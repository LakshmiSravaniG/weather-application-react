# 🌤️ Weather Application

A responsive weather application built using **React.js** that provides real-time weather information using the **OpenWeather API**. Users can search for any city and view current weather conditions, temperature, humidity, wind speed, and weather icons.

---

# 🚀 Live Demo

🔗 https://weather-application-react-40dc9z415-lakshmisravanigs-projects.vercel.app

---

# 📌 Project Summary

The **Weather Application** is a React-based web application that fetches real-time weather data from the OpenWeather API.

The application allows users to search for any city and view:

- Current temperature
- Weather conditions
- Humidity percentage
- Wind speed
- Dynamic weather icons

The project is developed using a **component-based architecture** with separate reusable components and an API service layer for better code organization.

---

# 1. Requirements

## Functional Requirements

- Search weather information by city name
- Fetch real-time weather data
- Display temperature in Celsius
- Display weather conditions with icons
- Display humidity information
- Display wind speed details
- Handle invalid city searches
- Show loading status while fetching data
- Support light and dark themes
- Provide responsive design for desktop and mobile devices


## Technical Requirements

- Node.js and npm
- React.js environment
- OpenWeather API key
- Modern web browser
- Internet connection

---

# 2. Project Stack and Architecture

## Technology Stack

### Frontend

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3

### Libraries and Tools

- Axios
- Vite
- npm

### API

- OpenWeather API

### Deployment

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
Weather Information Display
```


## Architecture Explanation

1. User enters a city name using the SearchBar component.
2. React captures user input using state management.
3. App.jsx manages application state and data flow.
4. weatherService.js handles API communication.
5. Axios sends requests to OpenWeather API.
6. OpenWeather API returns weather data in JSON format.
7. WeatherCard displays weather information dynamically.

---

# 3. Project Modules

## 1. Search Module

### Component:
`SearchBar.jsx`

### Responsibilities:

- Accept city input from the user
- Handle search operation
- Send city details to the application


---

## 2. Weather Display Module

### Component:
`WeatherCard.jsx`

### Responsibilities:

- Display temperature details
- Show weather conditions
- Display humidity information
- Display wind speed
- Render weather icons


---

## 3. API Service Module

### File:
`weatherService.js`

### Responsibilities:

- Connect with OpenWeather API
- Send HTTP requests using Axios
- Handle API response data


---

## 4. Application Module

### File:
`App.jsx`

### Responsibilities:

- Manage application state
- Handle component communication
- Control application flow

---

# 4. Functionality Explanation


## 🔍 City Weather Search

Users can enter any city name to get current weather information.

Flow:

1. User enters city name.
2. React stores input using state.
3. Axios sends API request.
4. Weather data is received.
5. Weather details are displayed.


---

## 🌡️ Real-Time Weather Information

The application displays:

- Temperature
- Weather condition
- Humidity
- Wind speed


---

## 🌤️ Dynamic Weather Icons

Weather icons change according to weather conditions received from the API.

Examples:

- Clear sky
- Cloudy weather
- Rain conditions


---

## ⏳ Loading and Error Handling

The application handles:

- Loading state during API requests
- Invalid city names
- API failures


---

## 🌙 Theme Support

Users can switch between:

- Light mode
- Dark mode


---

## 📱 Responsive Design

The application works on:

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

# 📂 Project Structure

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
├── package.json
├── vite.config.js
└── README.md
```

---

# 🔐 Security

- API keys are stored using environment variables.
- `.env` file is excluded using `.gitignore`.
- Sensitive information is not pushed to GitHub.

---

# 🚀 Deployment

The application is deployed using **Vercel**.

Live URL:

https://weather-application-react-40dc9z415-lakshmisravanigs-projects.vercel.app

---

# 6. Scope of Improvements

Future improvements include:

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