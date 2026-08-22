// ===============================
// MOBILE MENU
// ===============================

const menuButton = document.getElementById("menuButton");
const navMenu = document.querySelector(".nav-menu");

if (menuButton && navMenu) {
    menuButton.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}


// ===============================
// WHATSAPP CONTACT FORM
// ===============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get values from form
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        // Check fields
        if (!name || !phone || !message) {
            alert("Please fill in all fields.");
            return;
        }

       
        const whatsappNumber = "03284817982";

        // Create WhatsApp message
        const whatsappMessage =
            `Assalam-o-Alaikum Masha Allah Hardware Store,

Name: ${name}
Phone: ${phone}

Product Inquiry:
${message}

I would like to know about product availability and price.`;

        // Encode message for URL
        const encodedMessage = encodeURIComponent(whatsappMessage);

        // WhatsApp URL
        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        // Open WhatsApp
        window.open(whatsappURL, "_blank");

    });
}