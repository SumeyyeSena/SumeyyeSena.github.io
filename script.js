// JavaScript file for portfolio functionality

function toggleMenu() {
    const navMenu = document.querySelector('nav ul');
    navMenu.classList.toggle('active');
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Filter projects by category
function filterProjects(category) {
    const projects = document.querySelectorAll('#projects article');
    projects.forEach(project => {
        if (category === 'all' || project.dataset.category === category) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
}

// Lightbox functions
function openLightbox(imageSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imageSrc;
    lightbox.style.display = 'flex';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
}

// Event listeners for lightbox
document.addEventListener('DOMContentLoaded', function() {
    // Add click event to project images
    const projectImages = document.querySelectorAll('#projects img');
    projectImages.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            openLightbox(this.src);
        });
    });

    // Close lightbox when clicking the close button
    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', closeLightbox);

    // Close lightbox when clicking outside the image
    const lightbox = document.getElementById('lightbox');
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Form validation
    const contactForm = document.getElementById('contact-form');
    
    // Real-time validation functions
    function validateName() {
        const name = contactForm.name.value.trim();
        const errorElement = document.getElementById('name-error');
        if (!name) {
            errorElement.textContent = 'Name is required.';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }
    
    function validateEmail() {
        const email = contactForm.email.value.trim();
        const errorElement = document.getElementById('email-error');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            errorElement.textContent = 'Email is required.';
            return false;
        } else if (!emailRegex.test(email)) {
            errorElement.textContent = 'Please enter a valid email address.';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }
    
    function validateMessage() {
        const message = contactForm.message.value.trim();
        const errorElement = document.getElementById('message-error');
        if (!message) {
            errorElement.textContent = 'Message is required.';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }
    
    // Helper function to clear error if valid
    function clearErrorIfValid(fieldName) {
        if (fieldName === 'name' && contactForm.name.value.trim()) {
            document.getElementById('name-error').textContent = '';
        } else if (fieldName === 'email') {
            const email = contactForm.email.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && emailRegex.test(email)) {
                document.getElementById('email-error').textContent = '';
            }
        } else if (fieldName === 'message' && contactForm.message.value.trim()) {
            document.getElementById('message-error').textContent = '';
        }
    }
    
    // Add real-time validation event listeners
    contactForm.name.addEventListener('input', () => clearErrorIfValid('name'));
    contactForm.name.addEventListener('blur', validateName);
    
    contactForm.email.addEventListener('input', () => clearErrorIfValid('email'));
    contactForm.email.addEventListener('blur', validateEmail);
    
    contactForm.message.addEventListener('input', () => clearErrorIfValid('message'));
    contactForm.message.addEventListener('blur', validateMessage);
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isMessageValid) {
            // Simulate form submission
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
            // Clear errors after reset
            document.querySelectorAll('.error').forEach(error => error.textContent = '');
        }
    });
});