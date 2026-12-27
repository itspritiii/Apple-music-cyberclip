
async function updateSong() {
    try {
        const response = await fetch("/current-song");
        const song = await response.json();

        const albumCover =
            document.getElementById("album-cover");

        const songName =
            document.getElementById("song-name");

        const text = song.artist
            ? `✦ NOW PLAYING ✦ ${song.title} ✦ ${song.artist} ✦`
            : `✦ ${song.title} ✦`;

        songName.textContent = text.toUpperCase();

        if (song.artwork) {
            if (albumCover.getAttribute("src") !== song.artwork) {
                albumCover.src = song.artwork;
            }

            albumCover.style.visibility = "visible";
        } else {
            albumCover.style.visibility = "hidden";
        }

    } catch (error) {
        console.log("Error fetching song:", error);
    }
}

updateSong();

setInterval(updateSong, 2000);
