// ===============================
// NOVA - Get Started
// ===============================

const password =
    document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");

const passwordStatus =
    document.getElementById("passwordStatus");

const strengthBars =
    document.querySelectorAll(
        ".password-strength span"
    );


// ===============================
// SHOW / HIDE PASSWORD
// ===============================

togglePassword.addEventListener(
    "click",
    () => {

        const icon =
            togglePassword.querySelector("i");

        if (password.type === "password") {

            password.type = "text";

            icon.classList.remove(
                "bi-eye"
            );

            icon.classList.add(
                "bi-eye-slash"
            );

        } else {

            password.type = "password";

            icon.classList.remove(
                "bi-eye-slash"
            );

            icon.classList.add(
                "bi-eye"
            );

        }

    }
);


// ===============================
// PASSWORD STRENGTH
// ===============================

password.addEventListener(
    "input",
    () => {

        const value = password.value;

        let strength = 0;


        if (value.length >= 8) {
            strength++;
        }

        if (/[A-Z]/.test(value)) {
            strength++;
        }

        if (/[0-9]/.test(value)) {
            strength++;
        }

        if (/[^A-Za-z0-9]/.test(value)) {
            strength++;
        }


        strengthBars.forEach(
            (bar, index) => {

                bar.style.background =
                    index < strength
                        ? "#8b5cf6"
                        : "#27272a";

            }
        );


        if (value.length === 0) {

            passwordStatus.textContent =
                "Strong password required";

            passwordStatus.style.color =
                "#52525b";

        }

        else if (strength <= 1) {

            passwordStatus.textContent =
                "Weak password";

            passwordStatus.style.color =
                "#ef4444";

        }

        else if (strength === 2) {

            passwordStatus.textContent =
                "Medium password";

            passwordStatus.style.color =
                "#f59e0b";

        }

        else if (strength === 3) {

            passwordStatus.textContent =
                "Good password";

            passwordStatus.style.color =
                "#60a5fa";

        }

        else {

            passwordStatus.textContent =
                "Strong password";

            passwordStatus.style.color =
                "#34d399";

        }

    }
);


// ===============================
// FORM SUBMIT
// ===============================

const form =
    document.getElementById("signupForm");

form.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const terms =
            document.getElementById("terms").checked;


        if (name === "") {

            alert("Please enter your name.");

            return;

        }


        if (email === "") {

            alert("Please enter your email.");

            return;

        }


        if (password.value.length < 8) {

            alert(
                "Password must contain at least 8 characters."
            );

            return;

        }


        if (!terms) {

            alert(
                "Please accept the Terms of Service."
            );

            return;

        }


        // Demo only
        alert(
            "Account created successfully! 🚀"
        );

        form.reset();

        strengthBars.forEach(
            bar => {
                bar.style.background = "#27272a";
            }
        );

        passwordStatus.textContent =
            "Strong password required";

        passwordStatus.style.color =
            "#52525b";

    }
);