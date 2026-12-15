"use strict";

const gameCatalog = new URL("index.html?player=24", document.currentScript.src);
const gameMain = document.querySelector("main");
const gameStatus = document.createElement("p");
gameStatus.setAttribute("role", "status");
gameStatus.className = "game-loading";
gameStatus.textContent = "Wczytywanie gry…";
gameMain.prepend(gameStatus);

async function loadGamePage() {
  const response = await fetch(gameCatalog);
  if (!response.ok) throw new Error("Nie udało się pobrać planszy.");
  const catalog = new DOMParser().parseFromString(await response.text(), "text/html");
  const mode = document.body.dataset.playGame;
  const tile = catalog.querySelector(`a[data-game="${CSS.escape(mode)}"]`);
  if (!tile) throw new Error("Nie znaleziono gry w katalogu.");

  const actions = catalog.querySelector(".top-actions");
  const play = catalog.getElementById("play");
  const footer = catalog.querySelector(".games-footer");
  const section = tile.closest(".school-class, #dla-mozgu");
  play.querySelector("#back").href = new URL(`./#${section.id}`, gameCatalog);
  for (const asset of play.querySelectorAll("[src]")) {
    asset.src = new URL(asset.getAttribute("src"), gameCatalog);
  }

  document.querySelector(".top .outline").replaceWith(actions);
  gameStatus.after(play);
  document.querySelector("footer").replaceWith(footer);
  document.body.append(catalog.getElementById("rankings"), catalog.getElementById("editor"));

  await Promise.all([...catalog.querySelectorAll("script[src][defer]")].map(source =>
    new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = false;
      script.onload = resolve;
      script.onerror = reject;
      script.src = new URL(source.getAttribute("src"), gameCatalog);
      document.head.append(script);
    })
  ));

  if (play.hidden) throw new Error("Nie udało się uruchomić gry.");
  gameStatus.remove();
  document.querySelector(".game-guide h1").hidden = true;
}

loadGamePage().catch(() => {
  gameStatus.textContent = "Nie udało się wczytać gry. Odśwież stronę, aby spróbować ponownie.";
});
