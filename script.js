console.log("Script loaded successfully!");



openingLinesList = [
  "It started with a single line of code...",
  "...to 20+ completed projects.",
];

openingLine = document.getElementById("opening-line");
intro = document.getElementById("intro");
helloLine = document.getElementById("helloLine");
header = document.getElementById("header");
picture = document.querySelector(".rightPanel");
leftPanel = document.querySelector(".leftPanel");
tagLine = document.querySelector(".tagLine");
tagLine2 = document.querySelector(".line2");
scrollMsg = document.querySelector(".scrollMsg");

window.addEventListener("DOMContentLoaded", () => {
  const lines = openingLinesList;

  function showLine(lineText, next) {
    openingLine.innerHTML = lineText;
    openingLine.classList.remove("fadeOut");
    openingLine.classList.add("fadeIn");

    setTimeout(() => {
      openingLine.classList.remove("fadeIn");
      openingLine.classList.add("fadeOut");
      setTimeout(next, 1500); // Wait for fadeOut to finish before next action
    }, 1500); // Duration for each line on screen
  }

  showLine(lines[0], () => {
    showLine(lines[1], () => {
      helloLine.classList.remove("hidden");
      helloLine.classList.add("visible");
      intro.classList.add("hidden");
      helloLine.classList.add("fadeIn");
    });
  });
  setTimeout(() => {
    picture.classList.remove("hidden");
    picture.classList.add("visible");
    picture.classList.add("fadeIn");
  }, 11500);
  setTimeout(() => {
    header.classList.remove("hidden");
    header.classList.add("visible");
    header.classList.add("fadeIn");
    leftPanel.classList.remove("hidden");
    leftPanel.classList.add("visible");
    leftPanel.classList.add("fadeIn");
    tagLine.classList.remove("hidden");
    tagLine.classList.add("visible");
    tagLine.classList.add("fadeIn");
  }, 8500);
  setTimeout(() => {
    tagLine2.classList.remove("hidden");
    tagLine2.classList.add("visible");
    tagLine2.classList.add("fadeIn");
  }, 11000);
  setTimeout(() => {
    scrollMsg.classList.remove("hidden");
    scrollMsg.classList.add("visible");
  }, 13000);
});
