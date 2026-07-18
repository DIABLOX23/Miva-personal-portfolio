/* 
  Student: Chukwuebuka Amadi
  Function: Contact Form Validation
*/

function validateForm(event) {
    event.preventDefault(); // Prevents the page from refreshing

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Lab Requirement: Ensure no field is empty
    if (!name || !email || !phone || !message) {
        alert("Error: All fields are required!");
        return false;
    }

    // Lab Requirement: Email format validation
    if (!email.includes("@") || !email.includes(".")) {
        alert("Error: Please enter a valid email address.");
        return false;
    }

    // Lab Requirement: Phone number must contain only digits
    if (isNaN(phone)) {
        alert("Error: Phone number must contain only numbers.");
        return false;
    }

    // If all pass:
    alert("Success! Thank you, Chukwuebuka will get back to you soon.");
    document.getElementById("contactForm").reset(); // Clears the form
    return true;
}