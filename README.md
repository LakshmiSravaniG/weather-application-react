# Weather Application 🌤️

A responsive weather application built using **React.js** that provides real-time weather information using the **OpenWeather API**. Users can search for any city and view current weather conditions, temperature, humidity, wind speed, and weather icons.

## 🚀 Live Demo

(Add your deployed Vercel/Netlify link here)

## 📸 Screenshot

(Add your application screenshot here)

Example:

```
![Weather Application Screenshot](screenshots/weather-app.png)
```

---

## ✨ Features

- 🔍 Search weather by city name
- 🌡️ Display real-time temperature in Celsius
- 🌤️ Dynamic weather icons based on weather conditions
- ☁️ Weather condition details
- 💧 Humidity information
- 🌬️ Wind speed details
- 📍 Default weather loading on application start
- ⏳ Loading state handling
- ❌ Error handling for invalid cities
- 📱 Fully responsive design for desktop and mobile devices

---

## 🛠️ Technologies Used

- **React.js** - Frontend library
- **Vite** - Build tool and development environment
- **JavaScript (ES6+)** - Programming language
- **Axios** - API requests
- **OpenWeather API** - Real-time weather data
- **CSS3** - Styling and responsive design

---

## 📂 Project Structure

```
weather-application-react
│
├── public
│
├── src
│   │
│   ├── components
│   │   ├── SearchBar.jsx
│   │   └── WeatherCard.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── weatherService.js
│   └── main.jsx
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/LakshmiSravaniG/weather-application-react.git
```

### 2. Navigate into the project folder

```bash
cd weather-application-react
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure API Key

Create a `.env` file in the project root:

```env
VITE_WEATHER_API_KEY=your_openweather_api_key
```

Replace `your_openweather_api_key` with your OpenWeather API key.

### 5. Start the development server

```bash
npm run dev
```

Open the application:

```
http://localhost:5173/
```

---

## 🔄 Application Flow

1. User enters a city name in the search box.
2. React sends the request to the weather service.
3. Axios fetches weather data from OpenWeather API.
4. Weather information is displayed dynamically.
5. Error messages are shown for invalid city names.

---

## ⚛️ React Concepts Used

- Functional Components
- React Hooks
  - `useState`
  - `useEffect`
- Props for component communication
- Conditional Rendering
- API Integration
- Environment Variables

---

## 🔐 Security

- API keys are stored using environment variables.
- `.env` file is excluded from GitHub using `.gitignore`.

---

## 🌟 Future Improvements

- Add user's current location weather using Geolocation API
- Add 5-day weather forecast
- Add weather-based background changes
- Add dark/light theme
- Add search history
- Add temperature unit conversion (°C / °F)

---

## 👩‍💻 Author

**Lakshmi Sravani G**

GitHub:
https://github.com/LakshmiSravaniG

---

## 📄 License

This project is created for learning and portfolio purposes.
