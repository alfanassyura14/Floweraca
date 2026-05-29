document.addEventListener("DOMContentLoaded", () => {
  const openIntro = document.getElementById("openIntro");
  const introShell = document.querySelector(".intro-shell");
  const revealMessage = document.getElementById("revealMessage");

  if (!openIntro || !introShell || !revealMessage) {
    return;
  }

  openIntro.addEventListener("click", () => {
    document.body.classList.add("is-open");
    document.body.classList.remove("not-loaded");
    revealMessage.setAttribute("aria-hidden", "false");
    openIntro.classList.add("is-hidden");
    introShell.classList.add("is-hidden");
  });
});