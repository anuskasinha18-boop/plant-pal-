
import { auth, onAuthStateChanged, signOut } from "./firebase.js";

document.addEventListener("DOMContentLoaded", () => {
  const userNameEl = document.getElementById("userName");
  const logoutBtn = document.getElementById("logoutBtn");


  onAuthStateChanged(auth, (user) => {
    if (user) {
      const email = user.email;
      const name = email.split("@")[0];
      userNameEl.textContent = name;
    } else {
      window.location.href = "login.html";
    }
  });

  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
  });

  document.getElementById("weatherInsights").addEventListener("click", async () => {
    const city = "Kolkata";
    const apiKey = "80b906b224266d4ee4ead6e8bfda7cf4";
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    const data = await res.json();
    alert(`Weather in ${city}: ${data.weather[0].description}, ${data.main.temp}°C`);
  });

  document.getElementById("addPlant").addEventListener("click", () => {
    window.location.href = "addplant.html";
  });


  document.getElementById("viewGarden").addEventListener("click", () => {
    window.location.href = "garden.html";
  });

  document.getElementById("smartSuggestions").addEventListener("click", () => {
    alert("💡 Tip: Water your Monstera every 2–3 days and keep it near indirect sunlight!");
  });
});


