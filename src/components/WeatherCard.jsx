function WeatherCard({ weather }) {


  const iconUrl = 
  `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;


  return (

    <div className="weather-card">


      <h2>
        {weather.name}
      </h2>


      <img
        src={iconUrl}
        alt="weather icon"
      />


      <h1>
        {weather.main.temp} °C
      </h1>


      <p>
        Condition: {weather.weather[0].description}
      </p>


      <p>
        Humidity: {weather.main.humidity}%
      </p>


      <p>
        Wind Speed: {weather.wind.speed} m/s
      </p>


    </div>

  );

}


export default WeatherCard;