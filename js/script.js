

/* =========================================
   1. OPEN INVITATION BUTTON + MUSIC
========================================= */

const openInvitationButton = document.getElementById("open-invitation");
const page2 = document.getElementById("page-2");
const weddingMusic = document.getElementById("weddingMusic");

if (openInvitationButton) {
    openInvitationButton.addEventListener("click", function () {

        // BUKA UNDANGAN
        if (page2) {
            page2.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        // PUTAR MUSIK
        if (weddingMusic) {
            weddingMusic.play().catch(function (error) {
                console.warn("Musik belum dapat diputar:", error);
            });
        }

    });
}


/* =========================================
   1B. MUSIC PLAY / PAUSE CONTROL
========================================= */

const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

if (musicToggle && weddingMusic && musicIcon) {

    // KONDISI AWAL
    musicIcon.textContent = "♫";
    musicToggle.setAttribute("aria-label", "Putar musik");

    // SAAT MUSIK DIPUTAR
    weddingMusic.addEventListener("play", function () {
        musicIcon.textContent = "OFF";
        musicToggle.setAttribute("aria-label", "Jeda musik");
    });

    // SAAT MUSIK DIJEDA
    weddingMusic.addEventListener("pause", function () {
        musicIcon.textContent = "♫";
        musicToggle.setAttribute("aria-label", "Putar musik");
    });

    // TOMBOL PLAY / PAUSE
    musicToggle.addEventListener("click", function () {

        if (weddingMusic.paused) {

            weddingMusic.play().catch(function (error) {
                console.warn("Musik gagal diputar:", error);
            });

        } else {

            weddingMusic.pause();

        }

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
        new Date("2027-07-25T10:00:00+07:00").getTime();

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


/* =========================================
   8. PAGE 11 - WEDDING WISHES
========================================= */

const wishesForm = document.getElementById("wishesForm");

if (wishesForm) {

    const wishesName = document.getElementById("wishesName");
    const wishesMessage = document.getElementById("wishesMessage");
    const wishesCharCount = document.getElementById("wishesCharCount");
    const wishesSubmit = document.getElementById("wishesSubmit");
    const wishesStatus = document.getElementById("wishesStatus");
    const wishesList = document.getElementById("wishesList");

    let wishesRequestActive = false;

    /* -------------------------------------
       A. CHARACTER COUNTER
    ------------------------------------- */

    if (wishesMessage && wishesCharCount) {

        wishesMessage.addEventListener("input", function () {
            wishesCharCount.textContent = wishesMessage.value.length;
        });

    }


    /* -------------------------------------
       B. LOAD WISHES FROM GOOGLE SHEETS
    ------------------------------------- */

    function loadWishes() {

        if (!wishesList) return;

        wishesList.textContent = "";

        const loadingText = document.createElement("p");
        loadingText.className = "wishes-loading";
        loadingText.textContent = "Memuat ucapan...";

        wishesList.appendChild(loadingText);

        const callbackName = "handleWishesResult";
        const script = document.createElement("script");

        let responseReceived = false;

        function cleanup() {
            delete window[callbackName];
            script.remove();
        }

        window[callbackName] = function (response) {

            if (responseReceived) return;
            responseReceived = true;

            cleanup();

            wishesList.textContent = "";

            if (
                !response ||
                !response.success ||
                !Array.isArray(response.wishes)
            ) {

                const errorText = document.createElement("p");
                errorText.className = "wishes-loading";
                errorText.textContent = "Belum dapat memuat ucapan.";

                wishesList.appendChild(errorText);
                return;
            }

            if (response.wishes.length === 0) {

                const emptyText = document.createElement("p");
                emptyText.className = "wishes-loading";
                emptyText.textContent = "Belum ada ucapan.";

                wishesList.appendChild(emptyText);
                return;
            }

            response.wishes.forEach(function (wish) {

                const card = document.createElement("div");
                card.className = "wishes-card";

                const name = document.createElement("h4");
                name.className = "wishes-card-name";
                name.textContent = wish.name || "Tamu";

                const date = document.createElement("p");
                date.className = "wishes-card-date";
                date.textContent = wish.date || "";

                const message = document.createElement("p");
                message.className = "wishes-card-message";
                message.textContent = wish.message || "";

                card.appendChild(name);
                card.appendChild(date);
                card.appendChild(message);

                wishesList.appendChild(card);

            });

        };

        script.onerror = function () {

            if (responseReceived) return;
            responseReceived = true;

            cleanup();

            wishesList.textContent = "";

            const errorText = document.createElement("p");
            errorText.className = "wishes-loading";
            errorText.textContent = "Gagal menghubungkan ke server.";

            wishesList.appendChild(errorText);

        };

        script.src =
            GOOGLE_SCRIPT_URL +
            "?action=wishes" +
            "&callback=" + callbackName;

        document.body.appendChild(script);

    }


    /* -------------------------------------
       C. SUBMIT WISHES
    ------------------------------------- */

    wishesForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (wishesRequestActive) return;

        const guestToken =
            new URLSearchParams(window.location.search).get("tamu");

        if (!guestToken) {

            wishesStatus.textContent =
                "Link undangan tidak valid. Gunakan link undangan pribadi.";

            return;
        }

        const name = wishesName.value.trim();
        const message = wishesMessage.value.trim();

        if (!name || !message) {

            wishesStatus.textContent =
                "Mohon isi nama dan ucapan terlebih dahulu.";

            return;
        }

        if (name.length > 100 || message.length > 500) {

            wishesStatus.textContent =
                "Nama atau ucapan melebihi batas karakter.";

            return;
        }

        wishesRequestActive = true;

        wishesSubmit.disabled = true;
        wishesSubmit.textContent = "Mengirim...";
        wishesStatus.textContent = "";

        const callbackName = "handleWishResult";
        const script = document.createElement("script");

        let responseReceived = false;
        let requestTimeout = null;

        function cleanup() {

            if (requestTimeout) {
                clearTimeout(requestTimeout);
            }

            wishesRequestActive = false;

            wishesSubmit.disabled = false;
            wishesSubmit.textContent = "Kirim Ucapan";

            delete window[callbackName];
            script.remove();

        }

        window[callbackName] = function (response) {

            if (responseReceived) return;
            responseReceived = true;

            if (response && response.success) {

                wishesStatus.textContent =
                    "Terima kasih! Ucapan berhasil dikirim.";

                wishesForm.reset();

                if (wishesCharCount) {
                    wishesCharCount.textContent = "0";
                }

                cleanup();

                loadWishes();

            } else {

                wishesStatus.textContent =
                    response && response.message
                        ? response.message
                        : "Ucapan gagal dikirim.";

                cleanup();

            }

        };

        script.onerror = function () {

            if (responseReceived) return;
            responseReceived = true;

            wishesStatus.textContent =
                "Gagal menghubungkan ke server. Silakan coba kembali.";

            cleanup();

        };

        const params = new URLSearchParams({
            action: "saveWish",
            token: guestToken,
            name: name,
            message: message,
            callback: callbackName
        });

        script.src =
            GOOGLE_SCRIPT_URL + "?" + params.toString();

        document.body.appendChild(script);

        requestTimeout = setTimeout(function () {

            if (responseReceived) return;
            responseReceived = true;

            wishesStatus.textContent =
                "Server tidak merespons. Silakan coba kembali.";

            cleanup();

        }, 20000);

    });


    /* -------------------------------------
       D. LOAD WISHES WHEN PAGE OPENS
    ------------------------------------- */

    loadWishes();

}


/* =========================================
   SECTION 12 - LOVE GIFT
   COPY BANK ACCOUNT
========================================= */

const giftCopyButtons = document.querySelectorAll(".gift-copy-button");

giftCopyButtons.forEach((button) => {

    button.addEventListener("click", async function () {

        const accountNumber = this.dataset.account;

        // Cek apakah nomor rekening sudah diisi
        if (!accountNumber || accountNumber.trim() === "") {
            alert("Nomor rekening belum ditambahkan.");
            return;
        }

        try {

            await navigator.clipboard.writeText(accountNumber);

            const originalText = this.textContent;

            this.textContent = "Berhasil Disalin!";

            setTimeout(() => {
                this.textContent = originalText;
            }, 2000);

        } catch (error) {

            alert("Gagal menyalin nomor rekening. Silakan salin secara manual.");

            console.error("Copy rekening gagal:", error);

        }

    });

});

/* =========================================
   9. GLOBAL PAGE - REVEAL ON SCROLL
========================================= */

const invitationPages = document.querySelectorAll("main > section");

if ("IntersectionObserver" in window) {

    const pageObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("page-reveal-active");

            } else {

                entry.target.classList.remove("page-reveal-active");

            }

        });

    }, {
        root: null,
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0
    });

    invitationPages.forEach((page) => {
        pageObserver.observe(page);
    });

} else {

    invitationPages.forEach((page) => {
        page.classList.add("page-reveal-active");
    });

}
