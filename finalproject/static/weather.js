

        async function getWeather() {
            const apiKey = "831e9b560a0213efd757cab00b79cd5d"; // Your OpenWeatherMap API key
            const city = "Bangalore"; // Updated city to Bangalore
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

            try {
                const response = await fetch(url);
                const data = await response.json();

                if (data.cod === 200) {
                    document.getElementById("weather").innerHTML = `
                        <h3>${data.name}, ${data.sys.country}</h3>
                        <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
                        <p><strong>Weather:</strong> ${data.weather[0].description}</p>
                        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
                    `;
                } else {
                    document.getElementById("weather").innerHTML = `<p>Weather data not available for ${city}. Please check the city name.</p>`;
                }
            } catch (error) {
                document.getElementById("weather").innerHTML = "<p>Error fetching weather data. Please try again later.</p>";
            }
        }
