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

//-----------------------------------------------------------------------------
//Δημιουργία μηνύματος επιβεβαίωσης επιτυχούς αποστολής μηνύματος στην contact.
//-----------------------------------------------------------------------------

const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");

if (contactForm && successMessage) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        })
        .then(function(response) {

            if (response.ok) {
                contactForm.reset();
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

//---------------------------------------------------------------
// Δημιουργία επιλογής "Διαβάστε Περισσοτερα" στην καρτέλα About.
//---------------------------------------------------------------

const moreAbout = document.querySelector("#moreAbout");
const readMore = document.querySelector("#readMore");
let isOpen = false;

if (moreAbout && readMore) {

    readMore.addEventListener("click", function() {

        if (isOpen === false) {

            moreAbout.style.opacity = "1";
            moreAbout.style.maxHeight = "2000px";

            readMore.textContent = "Διαβάστε λιγότερα";

            isOpen = true;

        } else {

            moreAbout.style.opacity = "0";
            moreAbout.style.maxHeight = "0";

            readMore.textContent = "Διαβάστε περισσότερα";

            isOpen = false;

        }

    });

}

//------------------------------------------------------
// Δημιουργία εναλλαγής γλώσσας σε Ελληνικά και Αγγλικά.
//------------------------------------------------------

function setLanguage (language) {

    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach((element) => {
        const key = element.getAttribute("data-i18n");
        element.textContent = translations[language][key];
    });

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