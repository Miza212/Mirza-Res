

const begroetingElement = document.getElementById("begroeting");

if (begroetingElement) {

    const tijd = new Date();
    const uur = tijd.getHours();

    let begroeting;

    if (uur >= 6 && uur < 12) {
        begroeting = "Goedemorgen!";
    }
    else if (uur >= 12 && uur < 18) {
        begroeting = "Goedemiddag!";
    }
    else if (uur >= 18 && uur < 24) {
        begroeting = "Goedenavond!";
    }
    else {
        begroeting = "Goedenacht!";
    }

    begroetingElement.textContent = begroeting;
}




const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger && navLinks) {

    hamburger.addEventListener("click", function() {

        navLinks.classList.toggle("actief");

        if (navLinks.classList.contains("actief")) {
            hamburger.textContent = "✕";
        }
        else {
            hamburger.textContent = "☰";
        }

    });

}


function acceptCookies() {
  localStorage.setItem("cookieConsent", "all");
  document.getElementById("cookie-banner").style.display = "none";
}

function rejectCookies() {
  localStorage.setItem("cookieConsent", "rejected");
  document.getElementById("cookie-banner").style.display = "none";
}

if (localStorage.getItem("cookieConsent")) {
  document.getElementById("cookie-banner").style.display = "none";
}

function myFunction() {
  let element = document.body;
  element.classList.toggle("dark-mode");
}

document.querySelectorAll("img").forEach(function (img) {
  img.addEventListener("mouseover", function () {
    console.log("Hover over afbeelding:", img.alt);
  });
});

const deadline = new Date("2026-12-18T23:59:00").getTime();

function updateCountdown() {
  const verschil = deadline - new Date().getTime();

  if (verschil <= 0) {
    document.getElementById("countdown").textContent = "De deadline is verstreken!";
    return;
  }

  const dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
  const uren = Math.floor((verschil / (1000 * 60 * 60)) % 24);
  const minuten = Math.floor((verschil / (1000 * 60)) % 60);
  const seconden = Math.floor((verschil / 1000) % 60);

  document.getElementById("countdown").textContent =
    dagen + " dagen, " + uren + " uur, " + minuten + " minuten en " + seconden + " seconden";
}

updateCountdown();
setInterval(updateCountdown, 1000);