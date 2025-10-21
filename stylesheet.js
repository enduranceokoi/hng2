const form = document.getElementById("contact-form");
    const successMsg = document.getElementById("success");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let isValid = true;

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const subject = document.getElementById("subject");
      const message = document.getElementById("message");

      const fields = { name, email, subject, message };

      // Clear previous errors
      for (const key in fields) {
        document.getElementById(`error-${key}`).textContent = "";
      }

      // Validate
      if (!name.value.trim()) {
        document.getElementById("error-name").textContent = "Full name is required.";
        isValid = false;
      }

      const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!email.value.trim()) {
        document.getElementById("error-email").textContent = "Email is required.";
        isValid = false;
      } else if (!emailPattern.test(email.value)) {
        document.getElementById("error-email").textContent = "Enter a valid email (name@example.com).";
        isValid = false;
      }

      if (!subject.value.trim()) {
        document.getElementById("error-subject").textContent = "Subject is required.";
        isValid = false;
      }

      if (!message.value.trim()) {
        document.getElementById("error-message").textContent = "Message is required.";
        isValid = false;
      } else if (message.value.trim().length < 10) {
        document.getElementById("error-message").textContent = "Message must be at least 10 characters.";
        isValid = false;
      }

      if (isValid) {
        form.reset();
        successMsg.hidden = false;
        setTimeout(() => (successMsg.hidden = true), 5000);
      }
    });