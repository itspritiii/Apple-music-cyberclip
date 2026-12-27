
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));
app.use(express.static(__dirname));

let currentSong = {
    title: "Waiting for Apple Music",
    artist: "",
    artwork: ""
};

const artworkCache = new Map();

// Search Apple catalog for album artwork
async function getArtwork(title, artist) {

    const key = `${title}-${artist}`.toLowerCase();

    if (artworkCache.has(key)) {
        return artworkCache.get(key);
    }

    try {
        const query = encodeURIComponent(`${title} ${artist}`);

        const url =
            `https://itunes.apple.com/search?term=${query}&country=IN&entity=song&limit=10`;

        const response = await fetch(url);
        const data = await response.json();

        const normalize = text =>
            text.toLowerCase().trim();

        const match = data.results.find(track =>
            normalize(track.trackName || "") === normalize(title) &&
            normalize(track.artistName || "") === normalize(artist)
        );

        if (match && match.artworkUrl100) {

            const artwork = match.artworkUrl100.replace(
                "100x100bb",
                "600x600bb"
            );

            artworkCache.set(key, artwork);

            return artwork;
        }

    } catch (error) {
        console.log("Artwork error:", error.message);
    }

    return "";
}

// Receive song information from iPhone
app.post("/update-song", async (req, res) => {

    

    if (
        currentSong.title === title &&
        currentSong.artist === artist &&
        currentSong.artwork
    ) {
        return res.json({ success: true });
    }

    const artwork = await getArtwork(title, artist);

    currentSong = {
        title,
        artist,
        artwork
    };

    console.log("Now Playing:", title, "-", artist);
    console.log("Artwork:", artwork || "Not found");

    res.json({ success: true });
});

// Send song information to the display
app.get("/current-song", (req, res) => {
    res.json(currentSong);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
