# 🕹️ Cyberpunk Gameathon 2077

> "Wake up, Samantha. We have a city to burn."

A high-tech, physical Gameathon management system built with the Next.js 15 App Router. Features a "Hacker Terminal" registration flow, a 3D Digital ID card, an Admin QR Scanner, and a Real-time Live Leaderboard.

![Cyberpunk Gameathon](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDdtY2J6eHl5eHl5eHl5eHl5eHl5eHl5eHl5eHl5eHl5eSZlcD12MV9pbnRZX2dpZg/fH983G/giphy.gif)

## 🚀 Features

-   **🕵️ Player Passport (`/`)**: 
    -   Hacker Terminal input for new users.
    -   "System Processing" glitch animations.
    -   Persisted 3D Digital ID Card with unique QR Code.
-   **🛡️ Admin Scanner (`/admin`)**:
    -   Secure login (Default: `admin2077`).
    -   Integrated QR Code Scanner (Camera required).
    -   Manual Score Entry system.
-   **🏆 Live Leaderboard (`/live`)**:
    -   Real-time updates via Supabase.
    -   Animated Podium for Top 3 players.
    -   Glassmorphism UI.

## 🛠️ Tech Stack

-   **Framework**: Next.js 15 (App Router)
-   **Styling**: Tailwind CSS v4 + Custom Cyberpunk Theme
-   **Database**: Supabase (PostgreSQL + Realtime)
-   **Animations**: Framer Motion
-   **Utilities**: `html5-qrcode`, `react-qr-code`, `lucide-react`

## 📦 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/cyberpunk-gameathon.git
cd cyberpunk-gameathon
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

## 🧪 How to Test (Physical Flow)

1.  **Player**: Open `/` on your phone. Enter your name (e.g., "Viper"). Save your Digital ID.
2.  **Admin**: Open `/admin` on a laptop. Login with `admin2077`.
3.  **Scan**: Point the laptop camera at the phone screen to scan the QR code.
4.  **Score**: Enter points in the modal.
5.  **Watch**: See the `/live` leaderboard update instantly!

## 📄 License
MIT
