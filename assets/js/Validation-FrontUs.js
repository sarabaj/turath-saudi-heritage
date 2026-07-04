document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
  
    
    form.setAttribute("novalidate", true);
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();
  
      let isValid = true;
  
      // First Name
      const firstName = document.getElementById("contact-first-name");
      if (!/^[A-Za-z\s]{2,30}$/.test(firstName.value)) {
        showError(firstName, "First name must be 2–30 letters only.");
        isValid = false;
      }
  
      // Last Name
      const lastName = document.getElementById("contact-last-name");
      if (!/^[A-Za-z\s]{2,30}$/.test(lastName.value)) {
        showError(lastName, "Last name must be 2–30 letters only.");
        isValid = false;
      }
  
      // Gender
      const gender = document.getElementById("contact-gender");
      if (gender.value === "") {
        showError(gender, "Please select your gender.");
        isValid = false;
      }
  
      // Mobile Number
      const mobile = document.getElementById("contact-mobile");
      if (!/^\+9665\d{8}$/.test(mobile.value)) {
        showError(mobile, "Mobile must be in format: +9665XXXXXXXX");
        isValid = false;
      }
  
      // Date of Birth
      const dob = document.getElementById("contact-dob");
      if (!dob.value) {
        showError(dob, "Please select your date of birth.");
        isValid = false;
      }
  
      // Email
      const email = document.getElementById("contact-email");
      if (
        !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.value)
      ) {
        showError(email, "Email must be in format: example@email.com");
        isValid = false;
      }
  
      // Preferred Language
      const language = document.getElementById("contact-language");
      if (language.value === "") {
        showError(language, "Please select your preferred language.");
        isValid = false;
      }
  
      // Message
      const message = document.getElementById("contact-message");
      if (message.value.length < 2 || message.value.length > 300) {
        showError(message, "Message must be between 2 and 300 characters.");
        isValid = false;
      }
  
      if (isValid) {
        form.submit(); 
      }
    });
  
  
    const inputs = form.querySelectorAll("input, select, textarea");
    inputs.forEach((input) => {
      input.addEventListener("input", () => {
        const nextElement = input.nextElementSibling;
  
        if (nextElement && nextElement.classList.contains("error-message")) {
          const id = input.id;
          let valid = true;
  
          if (id === "contact-first-name" || id === "contact-last-name") {
            valid = /^[A-Za-z\s]{2,30}$/.test(input.value);
          } else if (id === "contact-mobile") {
            valid = /^\+9665\d{8}$/.test(input.value);
          } else if (id === "contact-email") {
            valid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(input.value);
          } else if (id === "contact-message") {
            valid = input.value.length >= 2 && input.value.length <= 300;
          }
  
          if (valid) {
            nextElement.remove();
          }
        }
      });
    });
  
   
    function showError(element, message) {
      const error = document.createElement("div");
      error.className = "error-message";
      error.innerText = message;
      element.parentNode.insertBefore(error, element.nextSibling);
    }
  
    
    function clearErrors() {
      const errors = document.querySelectorAll(".error-message");
      errors.forEach((err) => err.remove());
    }
  });
  