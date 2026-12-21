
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
   2. GOOGLE APPS SCRIPT URL
========================================= */

const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycby5IvsMxNAWnEgENXVYkqHlc6mReWysxAEfxucDdkLHRCTRdI3cOz4G3Z3TkB-WYcH64A/exec";


/* =========================================
   3. PAGE 2 - PERSONALIZED GUEST NAME
========================================= */

function loadGuestName() {

    const recipientName = document.getElementById("recipientName");

    if (!recipientName) return;

    const urlParams = new URLSearchParams(window.location.search);
    const guestToken = urlParams.get("tamu");

    if (!guestToken) {
        recipientName.textContent = "Nama Tamu";
        return;
    }

    const script = document.createElement("script");
    const callbackName = "handleGuestName";

    window[callbackName] = function (response) {

        if (response && response.success && response.name) {
            recipientName.textContent = response.name;
        } else {
            recipientName.textContent = "Nama Tamu";
            console.warn("Data tamu tidak ditemukan.");
        }

        delete window[callbackName];
        script.remove();
    };

    script.onerror = function () {

        recipientName.textContent = "Nama Tamu";

        console.error("Gagal menghubungkan ke Google Sheets.");

        delete window[callbackName];
        script.remove();
    };

    script.src =
        GOOGLE_SCRIPT_URL +
        "?token=" + encodeURIComponent(guestToken) +
        "&callback=" + callbackName;

    document.body.appendChild(script);
}

loadGuestName();


/* =========================================
   4. PAGE 6 - COUNTDOWN TIMER
========================================= */

function updateCountdown() {

    const weddingDate =
        new Date("2027-07-07T23:55:00+07:00").getTime();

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

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    daysElement.textContent = String(days).padStart(3, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =========================================
   5. JOURNEY SLIDER DOTS
========================================= */

const journeySlider = document.querySelector(".journey-slider");
const journeyDots = document.querySelectorAll("#journeyDots span");

if (journeySlider && journeyDots.length > 0) {

    journeySlider.addEventListener("scroll", () => {

        const currentPage = Math.round(
            journeySlider.scrollLeft / journeySlider.clientWidth
        );

        journeyDots.forEach((dot, index) => {

            if (index === currentPage) {
                dot.classList.add("active");
                dot.textContent = "●";
            } else {
                dot.classList.remove("active");
                dot.textContent = "○";
            }

        });

    });

}


/* =========================================
   6. GALLERY - DOTS FOLLOW SLIDER
========================================= */

const gallerySlider = document.getElementById("gallerySlider");
const galleryDots = document.querySelectorAll("#galleryDots span");

if (gallerySlider && galleryDots.length > 0) {

    gallerySlider.addEventListener("scroll", () => {

        const slideWidth = gallerySlider.clientWidth;

        const currentIndex = Math.round(
            gallerySlider.scrollLeft / slideWidth
        );

        galleryDots.forEach((dot, index) => {

            if (index === currentIndex) {
                dot.classList.add("active");
                dot.textContent = "●";
            } else {
                dot.classList.remove("active");
                dot.textContent = "○";
            }

        });

    });

}


/* =========================================
   7. PAGE 9 - RSVP TO GOOGLE SHEETS
========================================= */

const rsvpForm = document.getElementById("rsvpForm");

if (rsvpForm) {

    const rsvpName = document.getElementById("rsvpName");
    const rsvpQuantity = document.getElementById("rsvpQuantity");
    const rsvpStatus = document.getElementById("rsvpStatus");
    const rsvpSubmit = document.getElementById("rsvpSubmit");
    const rsvpMessage = document.getElementById("rsvpMessage");

    let rsvpRequestActive = false;
    let rsvpRequestTimeout = null;

    function finishRSVPRequest() {

        if (rsvpRequestTimeout) {
            clearTimeout(rsvpRequestTimeout);
            rsvpRequestTimeout = null;
        }

        rsvpRequestActive = false;
        rsvpSubmit.disabled = false;
        rsvpSubmit.textContent = "Kirim Konfirmasi";
    }

    rsvpForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (rsvpRequestActive) return;

        const urlParams = new URLSearchParams(window.location.search);
        const guestToken = urlParams.get("tamu");

        if (!guestToken) {
            rsvpMessage.textContent =
                "Link undangan tidak valid. Gunakan link undangan pribadi.";
            return;
        }

        const name = rsvpName.value.trim();
        const quantity = rsvpQuantity.value.trim();
        const status = rsvpStatus.value;

        if (!name || quantity === "" || !status) {
            rsvpMessage.textContent =
                "Mohon lengkapi seluruh formulir.";
            return;
        }

        const quantityNumber = Number(quantity);

        if (
            !Number.isInteger(quantityNumber) ||
            quantityNumber < 0 ||
            quantityNumber > 10
        ) {
            rsvpMessage.textContent =
                "Jumlah kehadiran harus antara 0 sampai 10 orang.";
            return;
        }

        if (status === "Hadir" && quantityNumber < 1) {
            rsvpMessage.textContent =
                "Jika hadir, jumlah kehadiran minimal 1 orang.";
            return;
        }

        if (status === "Tidak Hadir" && quantityNumber !== 0) {
            rsvpMessage.textContent =
                "Jika tidak hadir, jumlah kehadiran harus 0.";
            return;
        }

        rsvpRequestActive = true;

        rsvpSubmit.disabled = true;
        rsvpSubmit.textContent = "Mengirim...";
        rsvpMessage.textContent = "";

        const callbackName = "handleRsvpResult";
        const script = document.createElement("script");

        let responseReceived = false;

        function cleanupRequest() {

            finishRSVPRequest();

            delete window[callbackName];
            script.remove();
        }

        window[callbackName] = function (response) {

            if (responseReceived) return;

            responseReceived = true;

            if (response && response.success) {

                rsvpMessage.textContent =
                    "Terima kasih! Konfirmasi kehadiran berhasil dikirim.";

                rsvpForm.reset();

            } else {

                rsvpMessage.textContent =
                    response && response.message
                        ? response.message
                        : "Konfirmasi gagal dikirim.";

            }

            cleanupRequest();
        };

        script.onerror = function () {

            if (responseReceived) return;

            responseReceived = true;

            rsvpMessage.textContent =
                "Gagal menghubungkan ke server. Silakan coba kembali.";

            cleanupRequest();
        };

        const params = new URLSearchParams({
            action: "rsvp",
            token: guestToken,
            name: name,
            quantity: quantity,
            status: status,
            callback: callbackName
        });

        script.src =
            GOOGLE_SCRIPT_URL + "?" + params.toString();

        document.body.appendChild(script);

        // Timeout jika server tidak memberikan respons
        rsvpRequestTimeout = setTimeout(() => {

            if (responseReceived) return;

            responseReceived = true;

            rsvpMessage.textContent =
                "Server tidak merespons. Silakan coba kembali.";

            cleanupRequest();

        }, 20000);

    });

}
