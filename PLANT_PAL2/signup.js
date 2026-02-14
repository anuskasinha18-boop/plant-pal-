

import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

const form = document.getElementById("signupForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  
  if (name === "" || email === "" || password === "" || confirmPassword === "") {
    message.style.color = "red";
    message.textContent = "Please fill in all fields.";
    return;
  }

  if (password.length < 6) {
    message.style.color = "red";
    message.textContent = "Password must be at least 6 characters long.";
    return;
  }

  if (password !== confirmPassword) {
    message.style.color = "red";
    message.textContent = "Passwords do not match!";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    message.style.color = "red";
    message.textContent = "Please enter a valid email.";
    return;
  }

  try {
  
    await createUserWithEmailAndPassword(auth, email, password);
    message.style.color = "green";
    message.textContent = "Sign-up successful! Redirecting to login...";
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  } catch (error) {
    console.error("Signup error:", error.message);
    message.style.color = "red";
    message.textContent = error.message;
  }
});
