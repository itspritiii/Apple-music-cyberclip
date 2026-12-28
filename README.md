
<div align="center">

# 🎧 Apple Music CyberClip

### Wear your music. Turn sound into style.

A wearable music display that brings Apple Music album artwork to life through a circular smart hair clip.

![Status](https://img.shields.io/badge/Software-Prototype_Ready-ff9ecb?style=for-the-badge)
![Hardware](https://img.shields.io/badge/Hardware-In_Development-b39ddb?style=for-the-badge)
![Apple Music](https://img.shields.io/badge/Apple_Music-Integration-FA243C?style=for-the-badge)

</div>

---

## 🌸 About the Project

Apple Music CyberClip is a creative wearable technology project that combines music, fashion, software development and embedded systems.

The idea is to transform an ordinary hair clip into a smart accessory that displays the album artwork, song title and artist of the currently playing track on Apple Music.

The software prototype is functional, with physical hardware development planned as the next phase.

## ✨ Features

- Real-time Apple Music song detection
- Automatic album artwork retrieval
- Animated circular album display
- Rotating album artwork
- Circular song title and artist information
- Wireless communication using Wi-Fi
- Aesthetic pink-themed interface
- Compact wearable design concept

## 💻 Tech Stack

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Apple](https://img.shields.io/badge/Apple_Shortcuts-000000?style=for-the-badge&logo=apple&logoColor=white)

## ⚙️ How It Works

```mermaid
flowchart TD
    A[Apple Music on iPhone] --> B[Apple Shortcuts]
    B --> C[Song Title and Artist]
    C --> D[Node.js Server]
    D --> E[iTunes Artwork Lookup]
    E --> F[Circular Web Display]
    F -. Future Hardware .-> G[ESP32 Wearable Display]
```

Apple Shortcuts retrieves the currently playing song and sends its metadata to a local Node.js server.

The server retrieves matching album artwork and updates the circular web interface automatically.

## 🔧 Planned Hardware

| Component | Purpose |
|-----------|---------|
| ESP32-C3 Super Mini | Microcontroller and wireless communication |
| Circular LCD | Album artwork and song display |
| Rechargeable LiPo Battery | Portable power |
| Charging Circuit | Battery charging and protection |
| Voltage Regulator | Stable power supply |
| Hair Clip | Wearable attachment |
| Circular Enclosure | Hardware protection |

An existing smartwatch display may be reused, depending on its compatibility with the ESP32.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- iPhone with Apple Music
- Apple Shortcuts
- Shared Wi-Fi network or mobile hotspot

### Installation

Clone this repository and open the project folder.

Install the dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

Open the following address in your browser:

```text
http://localhost:3000
```

### Apple Shortcuts Configuration

1. Create a shortcut using Get Current Song.
2. Retrieve the song title and artist.
3. Send the information using an HTTP POST request.
4. Set the endpoint to:

```text
http://YOUR_LOCAL_IP:3000/update-song
```

5. Configure the JSON request body:

```json
{
  "title": "Song Title",
  "artist": "Artist Name"
}
```

6. Add a repeat loop and an 11-second wait interval.
7. Play music and run the shortcut.

## 📍 Development Roadmap

- [x] Circular user interface
- [x] Apple Music integration
- [x] Album artwork retrieval
- [x] Automatic song updates
- [x] Local wireless communication
- [ ] Long-running background reliability
- [ ] ESP32 firmware development
- [ ] Circular LCD integration
- [ ] Portable battery integration
- [ ] Wearable enclosure
- [ ] Final hardware assembly

## 💡 Inspiration

Inspired by cyberdeck culture, wearable electronics and the idea of making technology a part of everyday fashion.

This project explores the intersection of creativity, music, IoT and embedded systems.

## 👩‍💻 Developer

**Preeti Kumari**

B.Tech Computer Science & Engineering  
KIIT University

Passionate about programming, AI/ML, robotics, web development and creative technology.

---

<div align="center">

### Built with curiosity, creativity and code. ♡

⭐ Star this repository if you like the concept!

</div>
