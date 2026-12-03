//------------------------------------------------------------------------
//Επιλογή μεγένθυσης στοιχείων όταν ο χρήστης κάνει κλικ πάνω στην εικόνα.
//------------------------------------------------------------------------

const images = document.querySelectorAll(
    ".ptyxio, .toeic, .web-pages, .social-media"
);
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
if (lightbox && lightboxImage) {
    console.log(images);
    images.forEach(function(image) {
        image.addEventListener("click", function() {
            const lightboxImage = document.getElementById("lightbox-image");
            lightboxImage.src = image.src;
            lightbox.style.display = "flex";
        });
    });

    lightbox.addEventListener("click", function(event) {
        if (event.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

    const closeButton = document.getElementById("lightbox-close");
        if (closeButton) {
        closeButton.addEventListener("click", function() {
            lightbox.style.display = "none";
        });
    }

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }
    });
}


//---------------------------------------------------------------
// Δημιουργία επιλογής "Διαβάστε Περισσότερα" στην καρτέλα About.
//---------------------------------------------------------------

const moreAbout = document.querySelector("#moreAbout");
const readMore = document.querySelector("#readMore");

let isOpen = false;
let currentLanguage = "el";

if (moreAbout && readMore) {

    readMore.addEventListener("click", function() {

        if (isOpen === false) {

            moreAbout.style.opacity = "1";
            moreAbout.style.maxHeight = "2000px";

            readMore.textContent = translations[currentLanguage].buttonReadLess;

            isOpen = true;

        } else {

            moreAbout.style.opacity = "0";
            moreAbout.style.maxHeight = "0";

            readMore.textContent = translations[currentLanguage].buttonReadMore;

            isOpen = false;

        }

    });

}


//------------------------------------------------------
// Δημιουργία εναλλαγής γλώσσας σε Ελληνικά και Αγγλικά.
//------------------------------------------------------

function setLanguage(language) {

    // Ενημέρωση της τρέχουσας γλώσσας.
    currentLanguage = language;
    console.log("Selected language:", currentLanguage);
    localStorage.setItem("selectedLanguage", language);

    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach((element) => {

        const key = element.getAttribute("data-i18n");

        element.textContent = translations[language][key];

    });

    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");

    placeholders.forEach((element) => {

    const key = element.getAttribute("data-i18n-placeholder");

    element.placeholder = translations[language][key];

    });

    // Ενημέρωση του κουμπιού Read More / Read Less.
    if (readMore) {

        readMore.textContent = isOpen
            ? translations[language].buttonReadLess
            : translations[language].buttonReadMore;

    }

}


const greekButton = document.querySelector("#lang-el");
const englishButton = document.querySelector("#lang-en");

if (greekButton && englishButton) {

    greekButton.addEventListener("click", function() {

        setLanguage("el");

    });

    englishButton.addEventListener("click", function() {

        setLanguage("en");

    });

}

// Ανάκτηση της αποθηκευμένης γλώσσας.
const savedLanguage = localStorage.getItem("selectedLanguage");

// Εφαρμογή της αποθηκευμένης γλώσσας.
if (savedLanguage) {
    setLanguage(savedLanguage);
}


//------------------------------------------------------
// Έλεγχος εγκυρότητας και αποστολή φόρμας επικοινωνίας.
//------------------------------------------------------

const contactFormElement = document.querySelector("#contact-form");
const successMessage = document.querySelector("#success-message");

if (contactFormElement && successMessage) {

    const nameInput = document.querySelector("#onoma");
    const emailInput = document.querySelector("#email");
    const subjectInput = document.querySelector("#thema");
    const messageInput = document.querySelector("#message");

    function validateForm() {

        const language = currentLanguage;

        nameInput.setCustomValidity("");
        emailInput.setCustomValidity("");
        subjectInput.setCustomValidity("");
        messageInput.setCustomValidity("");

        if (!nameInput.value.trim()) {
            nameInput.setCustomValidity(
                translations[language].errorRequired
            );
        } else if (nameInput.value.trim().length < 3) {
            nameInput.setCustomValidity(
                translations[language].errorNameLength
            );
        }

        if (!emailInput.value.trim()) {
            emailInput.setCustomValidity(
                translations[language].errorRequired
            );
        } else if (!emailInput.validity.valid) {
            emailInput.setCustomValidity(
                translations[language].errorEmail
            );
        }

        if (!subjectInput.value.trim()) {
            subjectInput.setCustomValidity(
                translations[language].errorRequired
            );
        }

        if (!messageInput.value.trim()) {
            messageInput.setCustomValidity(
                translations[language].errorRequired
            );
        }
    }

    contactFormElement.addEventListener("submit", function(event) {

        event.preventDefault();

        successMessage.hidden = true;

        validateForm();

        if (!contactFormElement.reportValidity()) {
            return;
        }

        fetch(contactFormElement.action, {
            method: "POST",
            body: new FormData(contactFormElement),
            headers: {
                "Accept": "application/json"
            }
        })
        .then(function(response) {

            if (response.ok) {
                contactFormElement.reset();
                successMessage.hidden = false;
            } else {
                alert("Παρουσιάστηκε πρόβλημα κατά την αποστολή.");
            }

        })
        .catch(function() {
            alert("Δεν ήταν δυνατή η αποστολή. Δοκιμάστε ξανά.");
        });

    });
}