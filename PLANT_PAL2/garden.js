// my-garden.js
// 🌿 My Garden Page Script

const plantGrid = document.getElementById("plantGrid");
const emptyMsg = document.getElementById("emptyMsg");
const backBtn = document.getElementById("backBtn");

const API_KEY = "sk-8U9J69046521d5ae813213"; // Your Perenual API key
const SEARCH_URL = "https://perenual.com/api/species-list";

// 🔙 Back to Home
backBtn.addEventListener("click", () => {
  window.location.href = "explore.html";
});

// 🌱 Load plants from localStorage
document.addEventListener("DOMContentLoaded", async () => {
  const garden = JSON.parse(localStorage.getItem("myGarden")) || [];

  if (garden.length === 0) {
    emptyMsg.style.display = "block";
    plantGrid.innerHTML = "";
    return;
  }

  emptyMsg.style.display = "none";
  plantGrid.innerHTML = "";

  for (const plant of garden) {
    const imageUrl = plant.image || (await fetchPlantImage(plant.name));

    const card = document.createElement("div");
    card.className = "plant-card";
    card.innerHTML = `
      <img src="${imageUrl}" alt="${plant.name}">
      <h3>${plant.name}</h3>
      <p><i>${plant.scientific_name || "—"}</i></p>

      <div class="plant-info">
        <p><strong>☀️ Sunlight:</strong> ${plant.sunlight || "Not available"}</p>
        <p><strong>💧 Watering:</strong> ${plant.watering || "Not specified"}</p>
        <p><strong>🪴 Care Level:</strong> ${plant.careLevel || "Unknown"}</p>
        <p><strong>🌿 Cycle:</strong> ${plant.cycle || "Unknown"}</p>
      </div>

      <button class="remove-btn">❌ Remove</button>
    `;


    card.querySelector(".remove-btn").addEventListener("click", () => {
      removePlant(plant.id);
    });

    plantGrid.appendChild(card);
  }
});


function removePlant(plantId) {
  let garden = JSON.parse(localStorage.getItem("myGarden")) || [];
  garden = garden.filter((p) => p.id !== plantId);
  localStorage.setItem("myGarden", JSON.stringify(garden));
  location.reload();
}

async function fetchPlantImage(plantName) {
  try {
    const res = await fetch(`${SEARCH_URL}?key=${API_KEY}&q=${encodeURIComponent(plantName)}`);
    const data = await res.json();
    return (
      data.data?.[0]?.default_image?.regular_url ||
      "https://source.unsplash.com/300x200/?plant"
    );
  } catch (error) {
    console.error("Error fetching fallback image:", error);
    return "https://source.unsplash.com/300x200/?plant";
  }
}
