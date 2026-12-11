import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";


// ===============================
// REGISTER
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const message =
            document.getElementById("registerMessage");


        // Check password
        if (password !== confirmPassword) {

            message.textContent = "Passwords do not match.";
            message.style.color = "red";

            return;
        }


        // Password length
        if (password.length < 6) {

            message.textContent =
                "Password must contain at least 6 characters.";

            message.style.color = "red";

            return;
        }


        try {

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );


            const user = userCredential.user;


            // Save name in Firebase Authentication profile
            await updateProfile(user, {
                displayName: name
            });


            message.textContent =
                "Registration successful!";

            message.style.color = "green";


            // Go to login page
            setTimeout(() => {

                window.location.href = "login.html";

            }, 1500);


        } catch (error) {

            console.error(error);

            if (error.code === "auth/email-already-in-use") {

                message.textContent =
                    "This email is already registered.";

            } else if (error.code === "auth/invalid-email") {

                message.textContent =
                    "Please enter a valid email.";

            } else if (error.code === "auth/weak-password") {

                message.textContent =
                    "Password is too weak.";

            } else {

                message.textContent =
                    error.message;
            }

            message.style.color = "red";
        }

    });
}



// ===============================
// LOGIN
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();


        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        const message =
            document.getElementById("loginMessage");


        try {

            const userCredential =
                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );


            const user = userCredential.user;


            message.textContent =
                "Login successful!";

            message.style.color = "green";


            console.log("Logged in user:", user);


            // After login
            setTimeout(() => {

                window.location.href = "index.html";

            }, 1000);


        } catch (error) {

            console.error(error);


            if (
                error.code === "auth/invalid-credential" ||
                error.code === "auth/wrong-password"
            ) {

                message.textContent =
                    "Invalid email or password.";

            } else if (error.code === "auth/user-not-found") {

                message.textContent =
                    "User not found.";

            } else if (error.code === "auth/invalid-email") {

                message.textContent =
                    "Please enter a valid email.";

            } else {

                message.textContent =
                    error.message;
            }

            message.style.color = "red";
        }

    });
}



// ===============================
// FORGOT PASSWORD
// ===============================

const forgotPassword =
    document.getElementById("forgotPassword");


if (forgotPassword) {

    forgotPassword.addEventListener("click", async function (event) {

        event.preventDefault();


        const email =
            document.getElementById("loginEmail").value.trim();

        const message =
            document.getElementById("loginMessage");


        if (!email) {

            message.textContent =
                "Enter your email first.";

            message.style.color = "red";

            return;
        }


        try {

            await sendPasswordResetEmail(
                auth,
                email
            );


            message.textContent =
                "Password reset email sent.";

            message.style.color = "green";


        } catch (error) {

            console.error(error);

            message.textContent =
                error.message;

            message.style.color = "red";
        }

    });

}