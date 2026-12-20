/* =========================================
   1. OPEN INVITATION BUTTON
========================================= */

const openInvitationButton = document.getElementById("open-invitation");

const page2 = document.getElementById("page-2");


openInvitationButton.addEventListener("click", function () {

    page2.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

/* =========================================
   PAGE 6 - COUNTDOWN TIMER
========================================= */

function updateCountdown() {

    // Target: 7 Juli 2027, pukul 23.55 WIB
    const weddingDate = new Date("2027-07-07T23:55:00+07:00").getTime();

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    if (distance <= 0) {
        daysElement.textContent = "000";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysElement.textContent = String(days).padStart(3, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

// Jalankan langsung dan perbarui setiap detik
updateCountdown();
setInterval(updateCountdown, 1000);
