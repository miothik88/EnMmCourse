# Neon Glassmorphism English Academy (Web App)

A modern, high-performance, and visually immersive English learning platform designed specifically for the Myanmar community. This project utilizes a **Glassmorphism** aesthetic combined with **Neon** accents to provide a futuristic and engaging user experience.

## 🚀 Architecture Overview

The application is built using a **Modular Frontend Architecture**. Each learning module is decoupled into its own logic and data layer to ensure scalability and ease of maintenance.

-   **Structure:** Semantic HTML5 with a mobile-first approach.
-   **Styling:** Modern CSS3 featuring `backdrop-filter`, `linear-gradients`, and CSS Variables for theme consistency.
-   **Logic:** Vanilla JavaScript (ES6+) utilizing the `Fetch API` for dynamic data injection.
-   **Data Layer:** JSON-driven content management, allowing for easy updates to curriculum without touching core code.

## 📂 Project Structure

```text
├── index.html          # Main Dashboard (The Hub)
├── style.css           # Global Theme & Glassmorphism variables
├── script.js           # Navigation & Main Menu Logic
├── menu.json           # Dashboard Configuration
│
├── modules/
│   ├── aichat/         # AI Tutoring Interface (Pink/Cyan Theme)
│   ├── grammar/        # Lesson-based Learning (Purple/Blue Theme)
│   ├── speaking/       # Voice Practice Studio (Orange/Cyan Theme)
│   ├── listening/      # Audio Player & Transcripts (Deep Blue Theme)
│   ├── writing/        # Creative Editor (Violet/Pink Theme)
│   ├── oxford/         # Oxford 3000 Searchable List (Lime Theme)
│   └── translate/      # En-My Utility Tool (Blue/Gold Theme)
│
└── data/               # Centralized JSON Content Store
