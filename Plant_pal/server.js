const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files from the PLANT_PAL2 directory (sibling)
app.use(express.static(path.join(__dirname, '..', 'PLANT_PAL2')));

// Redirect root to index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'PLANT_PAL2', 'index.html'));
});

// Proxy route for Perenual API to avoid CORS
app.get('/api/plants', async (req, res) => {
    const { q, page } = req.query;
    const apiKey = "sk-x5QR698f78c3c2a3513213";
    const baseUrl = "https://perenual.com/api/species-list";

    try {
        const fetch = (await import('node-fetch')).default;
        const apiUrl = `${baseUrl}?key=${apiKey}&q=${encodeURIComponent(q || '')}`;

        console.log(`Proxying request to: ${apiUrl}`);
        const apiRes = await fetch(apiUrl);
        const data = await apiRes.json();

        res.json(data);
    } catch (error) {
        console.error("Proxy Error:", error);
        res.status(500).json({ error: "Failed to fetch data" });
    }
});

app.get('/api/plant-details/:id', async (req, res) => {
    const { id } = req.params;
    const apiKey = "sk-x5QR698f78c3c2a3513213";
    const detailsUrl = "https://perenual.com/api/species/details";

    try {
        const fetch = (await import('node-fetch')).default;
        const apiUrl = `${detailsUrl}/${id}?key=${apiKey}`;

        console.log(`Proxying details request to: ${apiUrl}`);
        const apiRes = await fetch(apiUrl);
        const data = await apiRes.json();

        res.json(data);
    } catch (error) {
        console.error("Proxy Error:", error);
        res.status(500).json({ error: "Failed to fetch details" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
