
import { auth, signInWithEmailAndPassword } from "./firebase.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("loginMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    message.style.color = "red";
    message.textContent = "Please fill in all fields.";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    message.style.color = "green";
    message.textContent = "Login successful! Redirecting...";
    console.log("✅ Firebase login success");

    setTimeout(() => {
      window.location.href = "explore.html";
    }, 1500);
  } catch (error) {
    console.error("Login error:", error.message);
    message.style.color = "red";
    message.textContent = "Invalid email or password!";
  }
});
