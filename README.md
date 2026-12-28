# 🌤️ Weather Application

A responsive weather application built using **React.js** that provides real-time weather information using the **OpenWeather API**.

Users can search for any city and view current weather conditions, temperature, humidity, wind speed, and dynamic weather icons.

The application follows a **component-based architecture** with reusable React components and a separate service layer for API communication.

---

# 🚀 Live Demo

🔗 https://weather-application-react-40dc9z415-lakshmisravanigs-projects.vercel.app

---

# 1. Requirements

## Functional Requirements

- Search weather information by city name
- Fetch real-time weather data
- Display temperature in Celsius
- Display weather conditions with icons
- Show humidity and wind speed details
- Handle invalid city searches
- Display loading state during API requests
- Support light and dark themes
- Provide responsive design for desktop and mobile devices

## Technical Requirements

- Node.js and npm
- React.js environment
- OpenWeather API key
- Modern web browser
- Internet connection

---

# 2. Technology Stack

## Frontend

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3

## Libraries and Tools

- Vite
- Axios
- npm

## API

- OpenWeather API

## Deployment

- Vercel

---

# 🏗️ Application Architecture

![Weather Application Architecture](screenshots/weather-architecture.png)

## Architecture Flow

```
User
 |
 ↓
React Application
 |
 ├── SearchBar Component
 |
 ├── WeatherCard Component
 |
 ↓
App.jsx
 |
 ↓
weatherService.js
 |
 ↓
Axios HTTP Request
 |
 ↓
OpenWeather API
 |
 ↓
Weather JSON Response
 |
 ↓
Display Weather Information
```

## Architecture Explanation

1. User enters a city name using SearchBar component.
2. React captures input using state management.
3. App.jsx manages application state and data flow.
4. weatherService.js handles API requests.
5. Axios communicates with OpenWeather API.
6. Weather data is returned in JSON format.
7. WeatherCard displays the weather details.

---

# 3. Project Modules

## Search Module

**Component:** SearchBar.jsx

Responsibilities:

- Accept city name input
- Handle search operation
- Trigger weather request

---

## Weather Display Module

**Component:** WeatherCard.jsx

Responsibilities:

- Display temperature
- Show weather conditions
- Display humidity
- Display wind speed
- Render weather icons

---

## API Service Module

**File:** weatherService.js

Responsibilities:

- Connect with OpenWeather API
- Send Axios requests
- Handle API responses

---

## Application Module

**File:** App.jsx

Responsibilities:

- Manage application state
- Control application flow
- Handle component communication

---

# 4. Functionalities

## 🔍 City Weather Search

Users can search any city to get current weather information.

Flow:

1. User enters city name.
2. React stores input using state.
3. Axios sends API request.
4. Weather response is received.
5. Data is displayed using React components.

---

## 🌡️ Real-Time Weather Information

The application displays:

- Temperature
- Weather condition
- Humidity
- Wind speed

---

## 🌤️ Dynamic Weather Icons

Weather icons change according to weather conditions received from OpenWeather API.

Examples:

- Clear sky
- Cloudy weather
- Rain conditions

---

## ⏳ Loading and Error Handling

The application handles:

- Loading states
- Invalid city names
- API failures

---

## 🌙 Theme Support

Users can switch between:

- Light mode
- Dark mode

---

## 📱 Responsive Design

The application supports:

- Desktop
- Tablet
- Mobile devices

---

# 5. Screenshots

## ☀️ Light Mode

![Light Mode](screenshots/light1.png)

![Light Mode](screenshots/light2.png)

## 🌙 Dark Mode

![Dark Mode](screenshots/dark1.png)

![Dark Mode](screenshots/dark2.png)

---

# 6. Project Structure

```
weather-application-react
│
├── screenshots
│   ├── light1.png
│   ├── light2.png
│   ├── dark1.png
│   ├── dark2.png
│   └── weather-architecture.png
│
├── src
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
├── package.json
├── vite.config.js
└── README.md
```

---

# 7. Installation and Setup

## Clone Repository

```bash
git clone https://github.com/LakshmiSravaniG/weather-application-react.git
```

## Navigate to Project

```bash
cd weather-application-react
```

## Install Dependencies

```bash
npm install
```

## Configure Environment Variables

Create `.env` file:

```env
VITE_WEATHER_API_KEY=your_openweather_api_key
```

## Run Application

```bash
npm run dev
```

Application runs at:

```
http://localhost:5173/
```

---

# 8. React Concepts Used

- Functional Components
- useState Hook
- useEffect Hook
- Props
- Conditional Rendering
- API Integration
- Environment Variables
- Component-based Architecture

---

# 9. Security

- API keys are stored using environment variables.
- `.env` file is excluded using `.gitignore`.
- Sensitive information is not uploaded to GitHub.

---

# 10. Deployment

The application is deployed using **Vercel**.

Live URL:

https://weather-application-react-40dc9z415-lakshmisravanigs-projects.vercel.app

---

# 11. Scope of Improvements

Future enhancements:

- Add current location weather using Geolocation API
- Add 5-day weather forecast
- Add weather animations
- Add search history
- Add Celsius/Fahrenheit conversion
- Add weather alerts
- Add weather map integration
- Improve UI animations

---

# 👩‍💻 Author

**Lakshmi Sravani G**

GitHub:

https://github.com/LakshmiSravaniG

---

# 📄 License

This project is created for learning and portfolio purposes.