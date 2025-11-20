document.addEventListener('DOMContentLoaded', function() {
    // Get the form element from contact.html
    const contactForm = document.getElementById('contact-form');

    // Check if the form exists before adding the event listener
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // 1. Prevent the default form submission (to handle validation first)
            event.preventDefault();

            // 2. Get input values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Simple flag to track validation success
            let isValid = true;

            // 3. Simple Validation Checks
            
            // Validate Name: Must not be empty
            if (name === '') {
                alert('Please enter your name.');
                document.getElementById('name').focus();
                isValid = false;
            } 
            
            // Validate Email: Basic non-empty and simple pattern check (contains '@' and '.')
            else if (email === '') {
                alert('Please enter your email address.');
                document.getElementById('email').focus();
                isValid = false;
            } else if (!validateEmail(email)) {
                alert('Please enter a valid email address (e.g., example@domain.com).');
                document.getElementById('email').focus();
                isValid = false;
            }
            
            // Validate Message: Must not be empty
            else if (message === '') {
                alert('Please enter your message.');
                document.getElementById('message').focus();
                isValid = false;
            }

            // 4. Submission Handling
            if (isValid) {
                // In a real application, you would send this data to a server here.
                // Since this is a static site, we just show a success message and clear the form.
                
                alert('Thank you, ' + name + '! Your message has been sent successfully.');
                
                // Reset the form after successful "submission"
                contactForm.reset();
            }
        });
    }


    /**
     * Function to perform a basic email format validation.
     * @param {string} email - The email string to validate.
     * @returns {boolean} - True if the email matches the simple pattern, otherwise false.
     */
    function validateEmail(email) {
        // Regex pattern for basic email validation (covers most common formats)
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

});