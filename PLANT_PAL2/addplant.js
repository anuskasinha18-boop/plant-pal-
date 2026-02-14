
const API_KEY = ""; // Not needed on client side anymore
const BASE_URL = "/api/plants";
const DETAILS_URL = "/api/plant-details";

const searchInput = document.getElementById("plantSearch");
const suggestions = document.getElementById("suggestions");
const plantDetails = document.getElementById("plantDetails");
const backBtn = document.getElementById("backBtn");
if (backBtn) {
  backBtn.addEventListener("click", () => {
    window.location.href = "explore.html";
  });
}

if (searchInput) {
  searchInput.addEventListener("input", async (e) => {
    const query = e.target.value.trim();
    suggestions.innerHTML = "";
    plantDetails.innerHTML = "";

    console.log("Searching for:", query); // Debug log

    if (query.length < 2) return;

    suggestions.innerHTML = "<p>Searching...</p>";

    try {
      const url = `${BASE_URL}?q=${encodeURIComponent(query)}`;
      console.log("Fetching:", url); // Debug log

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();
      console.log("API Response:", data); // Debug log

      suggestions.innerHTML = ""; // Clear loading message

      if (!data.data || data.data.length === 0) {
        suggestions.innerHTML = "<p>No matches found.</p>";
        return;
      }
      data.data.slice(0, 6).forEach((plant) => {
        const option = document.createElement("div");
        option.classList.add("suggestion");
        option.innerHTML = `
          <img src="${plant.default_image?.thumbnail || 'https://source.unsplash.com/50x50/?plant'}" alt="">
          <span>${plant.common_name || "Unknown"} <small>(${plant.scientific_name})</small></span>
        `;
        option.addEventListener("click", () => showPlantDetails(plant.id));
        suggestions.appendChild(option);
      });
    } catch (error) {
      console.error("Error fetching plant suggestions:", error);
      suggestions.innerHTML = `<p style="color:red">Failed to fetch plants: ${error.message}</p>`;
    }
  });
}
async function showPlantDetails(plantId) {
  suggestions.innerHTML = "";
  plantDetails.innerHTML = `<p>Loading plant details...</p>`;

  try {
    const res = await fetch(`${DETAILS_URL}/${plantId}`);
    const plant = await res.json();

    const image = plant.default_image?.regular_url || "https://source.unsplash.com/400x300/?plant";
    const name = plant.common_name || "Unknown Plant";
    const sciName = plant.scientific_name || "—";

    const sunlight = Array.isArray(plant.sunlight)
      ? plant.sunlight.join(", ")
      : plant.sunlight || "Bright to partial sunlight";

    const watering = plant.watering
      ? capitalize(plant.watering)
      : "Water when topsoil feels dry";

    const careLevel = plant.care_level
      ? capitalize(plant.care_level)
      : "Easy to maintain";

    const cycle = plant.cycle
      ? capitalize(plant.cycle)
      : "Perennial (lives multiple years)";

    plantDetails.innerHTML = `
      <div class="plant-card">
        <img src="${image}" alt="${name}">
        <h2>${name}</h2>
        <p><i>${sciName}</i></p>
        <p><strong>☀️ Sunlight:</strong> ${sunlight}</p>
        <p><strong>💧 Watering:</strong> ${watering}</p>
        <p><strong>🪴 Care Level:</strong> ${careLevel}</p>
        <p><strong>🌿 Cycle:</strong> ${cycle}</p>
        <button id="addBtn">➕ Add to My Garden</button>
      </div>
    `;

    document.getElementById("addBtn").addEventListener("click", () => addToGarden({
      id: plant.id,
      name,
      scientific_name: sciName,
      image,
      sunlight,
      watering,
      careLevel,
      cycle
    }));

  } catch (err) {
    console.error("Error fetching plant details:", err);
    plantDetails.innerHTML = `<p>Unable to load plant details. Please try again.</p>`;
  }
}

function addToGarden(plant) {
  const garden = JSON.parse(localStorage.getItem("myGarden")) || [];


  if (garden.some((p) => p.id === plant.id)) {
    alert(`${plant.name} is already in your garden 🌱`);
    return;
  }

  garden.push(plant);
  localStorage.setItem("myGarden", JSON.stringify(garden));
  alert(`${plant.name} added to your garden! 🌿`);
}

function loadMyGarden() {
  const container = document.getElementById("gardenGrid");
  if (!container) return;

  const garden = JSON.parse(localStorage.getItem("myGarden")) || [];

  if (garden.length === 0) {
    container.innerHTML = "<p>Your garden is empty 🌱</p>";
    return;
  }

  container.innerHTML = garden.map(
    (plant, index) => `
    <div class="garden-card">
      <img src="${plant.image || 'https://source.unsplash.com/300x200/?plant'}" alt="${plant.name}">
      <h3>${plant.name}</h3>
      <p><i>${plant.scientific_name}</i></p>
      <p><strong>☀️</strong> ${plant.sunlight}</p>
      <p><strong>💧</strong> ${plant.watering}</p>
      <button onclick="removePlant(${index})">❌ Remove</button>
    </div>
  `
  ).join("");
}

function removePlant(index) {
  const garden = JSON.parse(localStorage.getItem("myGarden")) || [];
  garden.splice(index, 1);
  localStorage.setItem("myGarden", JSON.stringify(garden));
  loadMyGarden();
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

document.addEventListener("DOMContentLoaded", loadMyGarden);
