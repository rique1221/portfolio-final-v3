# 🚀 Personal Portfolio — Henrique Valente

Welcome to the repository of my personal portfolio! Designed with a **space / spaceship panel** look ("aboard planet Earth"), this project combines a modern design with pure CSS animations and a **resizable interactive terminal**.

## ✨ Features

* **Space Panel Interface:** Starry background with a circuit grid, header with a light indicator, clipped side navigation (`clip-path`) and bottom status bar.
* **Orbiting Planet (Pure CSS):** On the home page, an animated spinning planet with an orbiting satellite, which changes colour with the active theme.
* **Dynamic Theme System:** 3 themes, saved with `localStorage`:
  * `earth` (default — blue and green tones)
  * `moon` (night background with silver/golden tones)
  * `mars` (warm, reddish tones)
* **Interactive, Resizable Terminal:** Lets you browse pages, change theme, play a mini-game, find *easter eggs* and **adjust the terminal height** by dragging the top bar (or using the `↑`/`↓` keys), with the height saved in `localStorage`.
* **Screen-Locked Layout (*App-like*):** The page takes exactly `100dvh` with no global *scroll*; only the central area scrolls when needed.
* **Typewriter Effect:** Dynamic text animation on the home page, respecting `prefers-reduced-motion`.
* **Responsive Design:** Adapts smoothly to smaller screens and mobile devices.

## 💻 Terminal Commands

The terminal at the bottom of each page accepts these commands:

| Category | Command | Description |
| :--- | :--- | :--- |
| **General** | `help` | Lists all available commands |
| | `clear` | Clears the terminal screen |
| **Navigation** | `home` | Opens the home page (`index.html`) |
| | `projects` | Opens the projects page (`projetos.html`) |
| | `about` | Opens the about page (`sobre.html`) |
| | `contact` | Opens the contact page (`contacto.html`) |
| **Themes** | `earth` | Activates the default theme |
| | `moon` | Activates the moon theme |
| | `mars` | Activates the Mars theme |
| **Fun** | `game` | Starts the number guessing game (1 to 20) |
| | `joke` | Shows a random programming joke |
| | `coffee` | Serves a coffee in ASCII art |
| | `time` | Shows the current time |
| | `hello` | Shows a welcome message |
| | `sudo` | Tries to run a command with privileges 😉 |
| **Links** | `github` | Opens my GitHub profile in a new tab |
| | `linkedin` | Opens my LinkedIn profile in a new tab |

## 📂 Project Structure

```text
.
├── index.html       # Home page with typewriter effect and orbiting planet
├── projetos.html    # Grid of projects (StockSage, MeteoApp, etc.)
├── sobre.html       # Personal introduction and languages/skills
├── contacto.html    # Social and contact links
├── css/
│   └── style.css    # Space styles, themes, CSS orbit, animations and responsiveness
└── js/
    └── script.js    # Terminal logic, resizable bar, themes and animations
```

## 🛠️ Technologies Used

* Semantic, accessible **HTML5** (`aria-label`, `aria-live`, `aria-current`, `role="separator"`)
* **CSS3** (Custom Properties, Flexbox, Grid, `color-mix()`, `clip-path`, `mask` with inline SVG, animations)
* **JavaScript (Vanilla)** (DOM, `localStorage`, Pointer Events for terminal resizing)
* **Google Fonts:** *Exo 2* and *Share Tech Mono*

## 🚀 How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/rique1221/<repository-name>.git
   ```
2. Go into the project folder:
   ```bash
   cd <repository-name>
   ```
3. Open `index.html` in your favourite browser (or use the **Live Server** extension in VS Code).

## 📬 Contact

* **GitHub:** [@rique1221](https://github.com/rique1221)
* **LinkedIn:** [Henrique Valente](https://www.linkedin.com/in/henrique-valente-3864031a1/)
* **Instagram:** [@henrique.valente12](https://www.instagram.com/henrique.valente12/)

---
Made by **Henrique Valente** · Computer Engineering Student
