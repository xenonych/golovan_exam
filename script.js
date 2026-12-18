const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const phone = document.getElementById("phone");
    const interests = document.querySelectorAll(".interest:checked");

    let valid = true;

    if (name.value.trim() === "") {
        name.classList.add("is-invalid");
        valid = false;
    } else {
        name.classList.remove("is-invalid");
    }

    if (email.value.trim() === "" || !email.checkValidity()) {
        email.classList.add("is-invalid");
        valid = false;
    } else {
        email.classList.remove("is-invalid");
    }

    if (password.value.length < 6) {
        password.classList.add("is-invalid");
        valid = false;
    } else {
        password.classList.remove("is-invalid");
    }

    const interestError = document.getElementById("interestError");

    if (interests.length === 0) {
        interestError.style.display = "block";
        valid = false;
    } else {
        interestError.style.display = "none";
    }
    const phonePattern = /^\+?[0-9\s()-]{10,20}$/;

        if (!phonePattern.test(phone.value.trim())) {
            phone.classList.add("is-invalid");
            valid = false;
        } else {
            phone.classList.remove("is-invalid");
        }

    if (!valid) {
        document.getElementById("result").style.display = "none";
        return;
    }

    document.getElementById("resultName").textContent = name.value.trim();
    document.getElementById("resultEmail").textContent = email.value;
    document.getElementById("resultPassword").textContent =
        "*".repeat(password.value.length);

    const selectedInterests = Array.from(interests)
        .map(item => item.value)
        .join(", ");

    document.getElementById("resultInterests").textContent =
        selectedInterests;

    document.getElementById("result").style.display = "block";
});