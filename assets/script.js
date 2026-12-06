
// ==========================================
// 01. REDIRECT WHEN ABOUT PAGE IS RELOADED
// ==========================================

(function () {
    try {
        const navigation = performance.getEntriesByType("navigation")[0];

        if (navigation && navigation.type === "reload") {
            window.location.replace("index.html");
        }
    } catch (error) {
        console.warn("Navigation detection unavailable:", error);
    }
})();


// ==========================================
// 02. SIDEBAR TOGGLE
// ==========================================

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

function closeSidebar() {
    sidebar.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';
}

menuToggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav-links a, .home-link").forEach(link => {
    link.addEventListener("click", closeSidebar);
});


// ==========================================
// 03. SCROLL REVEAL
// ==========================================

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});


// ==========================================
// 04. ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

const activeObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    },
    { rootMargin: "-25% 0px -60% 0px" }
);

sections.forEach(section => activeObserver.observe(section));


// ==========================================
// 05. BANKING COPY
// ==========================================

const copyBankingBtn = document.getElementById("copyBankingBtn");
const bankingCopyStatus = document.getElementById("bankingCopyStatus");

const bankingAccountNumber =
    document.getElementById("bankingAccountNumber").textContent.trim();

const bankingAccountHolder =
    document.getElementById("bankingAccountHolder").textContent.trim();

const bankingText =
    "STK: " + bankingAccountNumber + "\n" +
    "CTK: " + bankingAccountHolder;

async function copyBankingInformation() {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(bankingText);
        } else {
            const temporaryInput = document.createElement("textarea");

            temporaryInput.value = bankingText;
            temporaryInput.setAttribute("readonly", "");

            temporaryInput.style.position = "fixed";
            temporaryInput.style.opacity = "0";
            temporaryInput.style.pointerEvents = "none";

            document.body.appendChild(temporaryInput);

            temporaryInput.select();
            temporaryInput.setSelectionRange(
                0,
                temporaryInput.value.length
            );

            const copied = document.execCommand("copy");

            temporaryInput.remove();

            if (!copied) {
                throw new Error("Clipboard copy failed");
            }
        }

        copyBankingBtn.classList.add("copied");

        copyBankingBtn.innerHTML =
            '<i class="fa-solid fa-check"></i><span>ĐÃ SAO CHÉP</span>';

        bankingCopyStatus.textContent =
            "Đã sao chép STK và tên chủ tài khoản.";

    } catch (error) {
        copyBankingBtn.classList.remove("copied");

        copyBankingBtn.innerHTML =
            '<i class="fa-regular fa-copy"></i><span>SAO CHÉP</span>';

        bankingCopyStatus.textContent =
            "Không thể tự động sao chép. Vui lòng thử lại trên trình duyệt.";

        console.error("Banking copy error:", error);
    }
}

copyBankingBtn.addEventListener("click", copyBankingInformation);


// ==========================================
// 06. INTERACTIVE PROFILE IMAGES
// ==========================================

const heroImageGallery = document.getElementById("heroImageGallery");
const heroImageToggle = document.getElementById("heroImageToggle");
const heroImageSecondary = document.getElementById("heroImageSecondary");

heroImageToggle.addEventListener("click", () => {
    const expanded = heroImageGallery.classList.toggle("expanded");

    heroImageToggle.setAttribute(
        "aria-expanded",
        String(expanded)
    );

    heroImageToggle.setAttribute(
        "aria-label",
        expanded ? "Thu gọn ảnh" : "Mở ảnh thứ hai"
    );

    heroImageSecondary.setAttribute(
        "aria-hidden",
        String(!expanded)
    );
});


// ==========================================
// 07. ABOUT PAGE MUSIC SYSTEM
// ==========================================

const backgroundMusic = document.getElementById("backgroundMusic");
const musicModal = document.getElementById("musicModal");
const musicYesBtn = document.getElementById("musicYesBtn");
const musicNoBtn = document.getElementById("musicNoBtn");
const musicControl = document.getElementById("musicControl");

backgroundMusic.volume = 0.8;
backgroundMusic.loop = true;

let musicChoiceMade = false;


// UPDATE MUSIC BUTTON

function updateMusicButton(isPlaying) {

    musicControl.classList.toggle("is-playing", isPlaying);

    musicControl.setAttribute(
        "aria-pressed",
        String(isPlaying)
    );

    musicControl.setAttribute(
        "aria-label",
        isPlaying ? "Tắt nhạc nền" : "Bật nhạc nền"
    );

    musicControl.innerHTML = isPlaying
        ? '<i class="fa-solid fa-volume-high"></i><span>MUSIC ON</span>'
        : '<i class="fa-solid fa-volume-xmark"></i><span>MUSIC OFF</span>';
}


// OPEN MUSIC MODAL

function openMusicModal() {

    musicModal.classList.add("show");

    musicModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
}


// CLOSE MUSIC MODAL

function closeMusicModal() {

    musicModal.classList.remove("show");

    musicModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}


// PLAY MUSIC

async function playBackgroundMusic() {

    backgroundMusic.volume = 0.8;
    backgroundMusic.loop = true;

    try {

        await backgroundMusic.play();

        updateMusicButton(true);

        return true;

    } catch (error) {

        console.warn("Không thể phát nhạc:", error);

        updateMusicButton(false);

        return false;
    }
}


// STOP MUSIC

function stopBackgroundMusic() {

    backgroundMusic.pause();

    updateMusicButton(false);
}


// YES - ENABLE MUSIC

musicYesBtn.addEventListener("click", async () => {

    if (musicChoiceMade) return;

    musicChoiceMade = true;

    closeMusicModal();

    await playBackgroundMusic();

});


// NO - DISABLE MUSIC

musicNoBtn.addEventListener("click", () => {

    if (musicChoiceMade) return;

    musicChoiceMade = true;

    backgroundMusic.pause();

    backgroundMusic.currentTime = 0;

    updateMusicButton(false);

    closeMusicModal();

});


// MUSIC ON / OFF BUTTON

musicControl.addEventListener("click", async () => {

    musicChoiceMade = true;

    if (backgroundMusic.paused) {

        await playBackgroundMusic();

    } else {

        stopBackgroundMusic();

    }

});


// SYNCHRONIZE AUDIO STATE

backgroundMusic.addEventListener("play", () => {
    updateMusicButton(true);
});

backgroundMusic.addEventListener("pause", () => {
    updateMusicButton(false);
});


// INITIAL MUSIC STATE

updateMusicButton(false);

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        openMusicModal,
        { once: true }
    );

} else {

    openMusicModal();

}


// ==========================================
// 08. STOP MUSIC WHEN LEAVING ABOUT PAGE
// ==========================================

window.addEventListener("pagehide", () => {

    backgroundMusic.pause();

    backgroundMusic.currentTime = 0;

});


// ==========================================
// 09. VISIBILITY HANDLING
// ==========================================

document.addEventListener("visibilitychange", () => {

    if (document.hidden && !musicChoiceMade) {

        backgroundMusic.pause();

        backgroundMusic.currentTime = 0;

    }

});
