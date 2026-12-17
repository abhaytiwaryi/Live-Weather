# Live-Weather WebApp 🌤️

A modern, responsive weather application built with **React** and **Tailwind CSS** that fetches real-time weather data, air quality metrics, and forecasts using the Open-Meteo API.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

---

## ✨ Key Features

- **Real-Time Weather & AQI:** Live temperature, feels-like temperature, wind speed, and Air Quality Index powered by Open-Meteo.
- **Dynamic Sun Timeline:** An interactive SVG curve tracking the sun's live position between sunrise and sunset, paired with dynamic UV index labels (`Low`, `Mild`, `High`, `Very high`).
- **3-Hour Forecast Breakdown:** Automatically aligns with your local time to display temperature forecasts every 3 hours (`Now`, `+3h`, `+6h`, etc.).
- **City Search:** Instantly fetch and update weather data for any location.
- **Glassmorphism UI:** Clean, translucent card layouts built with Tailwind CSS and Lucide icons.

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **API:** [Open-Meteo Weather API](https://open-meteo.com/)

---

## 🚀 Getting Started

Follow these steps to run the project locally on your machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Live-Weather.git
   ```

2. **Navigate to the project folder**
   ```bash
   cd Live-Weather
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

---

## 📸 Preview

> *Tip: Take a screenshot of your app, save it in your project folder (e.g., `preview.png`), and replace the link below:*
>
> `![App Preview](./preview.png)`

---

## 🤝 Future Improvements

- [ ] Dynamic weather condition icons mapped to Open-Meteo `weather_code`
- [ ] Extended 7-day weekly forecast view
- [ ] Dark / Light mode toggle based on local sunset time

---

Built by **Abhay Raj**