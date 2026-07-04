document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".reservation-container form");
  
    form.setAttribute("novalidate", true);
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();
  
      let isValid = true;
  
      // Trip
      const trip = document.getElementById("trip");
      if (!trip.value) {
        isValid = false;
        showError(trip, "Please select a trip.");
      }
  
      // Full Name
      const name = document.getElementById("name");
      if (name.value.trim().length < 2) {
        isValid = false;
        showError(name, "Full name must be at least 2 characters.");
      }
  
      // Email
      const email = document.getElementById("email");
      if (
        !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.value)
      ) {
        isValid = false;
        showError(email, "Email must be in format: example@email.com");
      }
  
      // Phone
      const mobile = document.getElementById("phone");
        if (!/^\+9665\d{8}$/.test(mobile.value)) {
          showError(mobile, "Mobile must be in format: +9665XXXXXXXX");
          isValid = false;
        }
  
  
      // Transaction Number
      const transaction = document.getElementById("transaction");
      if (!/^\d{4}$/.test(transaction.value.trim())) {
        isValid = false;
        showError(transaction, "Transaction number must be exactly 4 digits.");
      }
  
      // Notes
      const notes = document.getElementById("notes");
      if (notes.value.trim().length < 4 || notes.value.trim().length > 400) {
        isValid = false;
        showError(notes, "Notes must be between 4 and 400 characters.");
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
  
          if (id === "trip") {
            valid = trip.value !== "";
          } else if (id === "name") {
          valid = /^[A-Za-z\s]{2,30}$/.test(input.value);
          } else if (id === "email") {
            valid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(input.value);
          } else if (id === "phone") {
            valid = /^\+9665\d{8}$/.test(input.value);
          } else if (id === "transaction") {
            valid = /^\d{4}$/.test(input.value);
          } else if (id === "notes") {
            valid = input.value.trim().length >= 4 && input.value.trim().length <= 400;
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
  