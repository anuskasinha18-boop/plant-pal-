import { auth, onAuthStateChanged, signOut } from "./firebase.js";


document.addEventListener("DOMContentLoaded", () => {
  const userNameElement = document.getElementById("userName");
  const logoutBtn = document.getElementById("logoutBtn");


  onAuthStateChanged(auth, (user) => {
    if (user) {

      const email = user.email;
      const name = email.split("@")[0];
      userNameElement.textContent = `Welcome, ${name}!`;
    } else {

      window.location.href = "login.html";
    }
  });


  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
  });
});
