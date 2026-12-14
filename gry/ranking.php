<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const GAMES = ['find', 'memory', 'count', 'letter', 'odd', 'math', 'sequence', 'cipher', 'cases',
    'maze', 'reflex', 'snowball', 'sleigh', 'addition', 'times', 'equations', 'powers', 'order', 'units',
    'reading', 'writing', 'language', 'listening', 'numbers', 'shapes', 'measures', 'nature', 'safety', 'community',
    'texts2', 'writing2', 'composition2', 'spelling2', 'multiply2', 'wordproblems2', 'practical2',
    'geometry2', 'nature2', 'health2', 'citizenship2',
    'reading3', 'writing3', 'grammar3', 'numbers3', 'problems3', 'practical3', 'nature3', 'health3', 'poland3',
    'texts4', 'language4', 'naturals4', 'fractions4', 'history4', 'nature4',
    'english4', 'coding4', 'music4', 'art4', 'tech4',
    'myths5', 'writing5', 'decimals5', 'geometry5', 'history5', 'biology5', 'poland5',
    'world5', 'english5', 'informatics5', 'health5',
    'texts6', 'writing6', 'integers6', 'scale6', 'history6', 'animals6', 'earth6', 'europe6',
    'english6', 'informatics6', 'health6',
    'literature7', 'algebra7', 'history7', 'poland7', 'body7', 'physics7', 'chemistry7',
    'english7', 'algorithms7', 'health7',
    'literature8', 'geometry8', 'history8', 'world8', 'genetics8', 'physics8', 'chemistry8',
    'citizens8', 'safety8', 'english8', 'data8', 'health8'];
const SESSION_LIMIT = 12;
const RUN_LIFETIME = 7200;

function respond(int $status, array $data): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

function category(array $input): string
{
    $game = $input['game'] ?? '';
    $level = $input['level'] ?? '';
    $direction = $input['direction'] ?? '';
    $sizes = ['easy' => 20, 'hard' => 30, 'veryHard' => 40, 'extreme' => 60];
    if (!in_array($game, GAMES, true) || !is_string($level) || !isset($sizes[$level])
        || ($sizes[$level] > 30 && !in_array($game, ['maze', 'memory'], true))
        || ($game === 'find' && !in_array($direction, ['picture', 'word'], true))) {
        respond(400, ['error' => 'Wybierz prawidłową grę i poziom.']);
    }
    $category = $game . ':' . $level . ':' . $sizes[$level];
    return $game === 'find' ? $category . ':' . $direction : $category;
}

function database(): PDO
{
    $root = realpath($_SERVER['DOCUMENT_ROOT']);
    if ($root === false) {
        throw new RuntimeException('Document root is unavailable.');
    }
    $directory = getenv('GRY_DATA_DIR') ?: dirname($root) . '/fabryka-gier-data';
    $parent = realpath(dirname($directory));
    $resolved = realpath($directory) ?: ($parent === false ? '' : $parent . '/' . basename($directory));
    if ($resolved === '' || $resolved === $root || str_starts_with($resolved . '/', $root . '/')) {
        throw new RuntimeException('GRY_DATA_DIR must be outside the document root.');
    }
    if (!is_dir($directory) && !@mkdir($directory, 0700) && !is_dir($directory)) {
        throw new RuntimeException('Cannot create ranking storage directory.');
    }
    $path = $directory . '/ranking.sqlite';
    $database = new PDO('sqlite:' . $path);
    $database->exec('PRAGMA busy_timeout = 5000');
    $database->exec('CREATE TABLE IF NOT EXISTS scores (
        category TEXT NOT NULL, player TEXT NOT NULL, name TEXT NOT NULL,
        time INTEGER NOT NULL, saved_at INTEGER NOT NULL,
        PRIMARY KEY (category, player)
    )');
    $database->exec('CREATE INDEX IF NOT EXISTS scores_order ON scores (category, time, saved_at, player)');
    return $database;
}

function secureCookie(): bool
{
    return !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
}

function getPlayer(): string
{
    $player = $_COOKIE['fabryka_gry_player'] ?? '';
    if (is_string($player) && preg_match('/\A[a-f0-9]{32}\z/', $player)) {
        return $player;
    }
    $player = bin2hex(random_bytes(16));
    setcookie('fabryka_gry_player', $player, [
        'expires' => time() + 31536000, 'path' => '/gry/', 'secure' => secureCookie(),
        'httponly' => true, 'samesite' => 'Lax'
    ]);
    return $player;
}

function visitCount(bool $register): int
{
    $database = database();
    if ($register) {
        $database->exec('CREATE TABLE IF NOT EXISTS visits (
            id INTEGER PRIMARY KEY CHECK (id = 1), total INTEGER NOT NULL
        )');
        if (($_COOKIE['fabryka_gry_visit'] ?? '') !== '1') {
            $database->exec('INSERT INTO visits (id, total) VALUES (1, 1)
                ON CONFLICT(id) DO UPDATE SET total = visits.total + 1');
            setcookie('fabryka_gry_visit', '1', [
                'expires' => time() + 1800, 'path' => '/gry/', 'secure' => secureCookie(),
                'httponly' => true, 'samesite' => 'Lax'
            ]);
        }
    } elseif (!$database->query("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'visits'")->fetchColumn()) {
        return 0;
    }
    return (int) $database->query('SELECT total FROM visits WHERE id = 1')->fetchColumn();
}

try {
    $method = $_SERVER['REQUEST_METHOD'];
    if ($method === 'GET') {
        if (($_GET['visits'] ?? '') === '1') {
            respond(200, ['visits' => visitCount(false)]);
        }
        $category = category($_GET);
        $statement = database()->prepare('SELECT name, time FROM scores WHERE category = ?
            ORDER BY time, saved_at, player LIMIT 10');
        $statement->execute([$category]);
        respond(200, ['entries' => $statement->fetchAll(PDO::FETCH_ASSOC)]);
    }
    if ($method !== 'POST') {
        header('Allow: GET, POST');
        respond(405, ['error' => 'Niedozwolona metoda.']);
    }
    if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
        respond(415, ['error' => 'Wymagany jest format JSON.']);
    }
    $body = file_get_contents('php://input', false, null, 0, 2049);
    $input = json_decode($body, true);
    if (strlen($body) > 2048 || !is_array($input)) {
        respond(400, ['error' => 'Nieprawidłowe zgłoszenie.']);
    }
    if (($input['action'] ?? '') === 'visit') {
        respond(200, ['visits' => visitCount(true)]);
    }
    session_name('fabryka_gry_run');
    if (!session_start([
        'use_strict_mode' => 1, 'use_only_cookies' => 1, 'gc_maxlifetime' => RUN_LIFETIME,
        'cookie_path' => '/gry/', 'cookie_secure' => secureCookie(),
        'cookie_httponly' => true, 'cookie_samesite' => 'Lax'
    ])) {
        throw new RuntimeException('Cannot open ranking session.');
    }

    $now = microtime(true);
    $_SESSION['runs'] = array_filter($_SESSION['runs'] ?? [], static fn(array $run): bool =>
        $now - $run['started'] < RUN_LIFETIME);
    $action = $input['action'] ?? '';
    if ($action === 'start') {
        $category = category($input);
        $token = bin2hex(random_bytes(24));
        $_SESSION['runs'] = array_slice($_SESSION['runs'], -(SESSION_LIMIT - 1), null, true);
        $_SESSION['runs'][$token] = ['category' => $category, 'started' => $now, 'player' => getPlayer()];
        respond(200, ['token' => $token]);
    }

    $token = $input['token'] ?? '';
    if (!is_string($token) || !preg_match('/\A[a-f0-9]{48}\z/', $token) || !isset($_SESSION['runs'][$token])) {
        respond(409, ['error' => 'Ta rozgrywka wygasła. Zagraj jeszcze raz, aby zapisać czas online.']);
    }
    $run = &$_SESSION['runs'][$token];
    if ($action === 'finish') {
        $run['time'] ??= max(1, (int) round(($now - $run['started']) * 1000));
        respond(200, ['time' => $run['time']]);
    }
    if ($action !== 'save' || !isset($run['time'])) {
        respond(409, ['error' => 'Najpierw ukończ rozgrywkę.']);
    }
    if (isset($run['saved'])) {
        respond(200, $run['saved']);
    }
    $name = $input['name'] ?? '';
    $name = is_string($name) ? trim($name) : '';
    if (!preg_match('/\A[\p{L}\p{N}][\p{L}\p{N} _-]{0,23}\z/u', $name)) {
        respond(422, ['error' => 'Wybierz pseudonim do 24 znaków. Użyj liter, cyfr, spacji, łącznika lub podkreślenia.']);
    }

    $db = database();
    $statement = $db->prepare('INSERT INTO scores (category, player, name, time, saved_at) VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(category, player) DO UPDATE SET name = excluded.name, time = excluded.time, saved_at = excluded.saved_at
        WHERE excluded.time < scores.time');
    $statement->execute([$run['category'], $run['player'], $name, $run['time'], (int) floor($now * 1000)]);
    $saved = $statement->rowCount() > 0;
    $best = $db->prepare('SELECT time FROM scores WHERE category = ? AND player = ?');
    $best->execute([$run['category'], $run['player']]);
    $run['saved'] = ['saved' => $saved, 'best' => (int) $best->fetchColumn()];
    respond(200, $run['saved']);
} catch (Throwable $exception) {
    error_log('Fabryka Gier ranking: ' . $exception->getMessage());
    respond(503, ['error' => 'Ranking wspólny jest chwilowo niedostępny.']);
}
