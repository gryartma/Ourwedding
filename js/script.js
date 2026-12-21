
/* =========================================
   1. OPEN INVITATION BUTTON
========================================= */

const openInvitationButton = document.getElementById("open-invitation");
const page2 = document.getElementById("page-2");

if (openInvitationButton && page2) {
    openInvitationButton.addEventListener("click", function () {
        page2.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}


/* =========================================
   2. PAGE 2 - PERSONALIZED GUEST NAME
========================================= */

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby5IvsMxNAWnEgENXVYkqHlc6mReWysxAEfxucDdkLHRCTRdI3cOz4G3Z3TkB-WYcH64A/exec";

function loadGuestName() {

    const recipientName = document.getElementById("recipientName");

    if (!recipientName) return;

    // Ambil token dari URL
    const urlParams = new URLSearchParams(window.location.search);
    const guestToken = urlParams.get("tamu");

    // Jika tidak ada token
    if (!guestToken) {
        recipientName.textContent = "Nama Tamu";
        return;
    }

    // Panggil Google Apps Script
    const script = document.createElement("script");

    const callbackName = "handleGuestName";

    // Callback menerima hasil dari Google Sheets
    window[callbackName] = function (response) {

        if (response && response.success && response.name) {

            recipientName.textContent = response.name;

        } else {

            recipientName.textContent = "Nama Tamu";

            console.warn("Data tamu tidak ditemukan.");

        }

        // Bersihkan callback dan script
        delete window[callbackName];
        script.remove();

    };

    script.onerror = function () {

        recipientName.textContent = "Nama Tamu";

        console.error("Gagal menghubungkan ke Google Sheets.");

        delete window[callbackName];
        script.remove();

    };

    // Kirim token ke Apps Script
    script.src =
        GOOGLE_SCRIPT_URL +
        "?token=" + encodeURIComponent(guestToken) +
        "&callback=" + callbackName;

    document.body.appendChild(script);

}

// Jalankan pembacaan nama tamu
loadGuestName();


/* =========================================
   3. PAGE 6 - COUNTDOWN TIMER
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


/* =========================================
   4. JOURNEY SLIDER DOTS
========================================= */

const journeySlider = document.querySelector('.journey-slider');
const journeyDots = document.querySelectorAll('#journeyDots span');

if (journeySlider && journeyDots.length > 0) {

    journeySlider.addEventListener('scroll', () => {

        const currentPage = Math.round(
            journeySlider.scrollLeft / journeySlider.clientWidth
        );

        journeyDots.forEach((dot, index) => {

            if (index === currentPage) {
                dot.classList.add('active');
                dot.textContent = '●';
            } else {
                dot.classList.remove('active');
                dot.textContent = '○';
            }

        });

    });

}
