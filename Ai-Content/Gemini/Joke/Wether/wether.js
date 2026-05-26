// 🔍 DOM Selection
const cityInput =
document.getElementById("city");

const searchBtn =
document.getElementById("search-btn");

const temp =
document.getElementById("temp");

const weatherText =
document.getElementById("weather-text");

const weatherIcon =
document.getElementById("weather-icon");

const wind =
document.getElementById("wind");

const humidity =
document.getElementById("humidity");

const pressure =
document.getElementById("pressure");



// 🌦 Get Weather Function
async function getWeather(){

    try{

        // 🏙 City Name
        const cityName =
        cityInput.value.trim();



        // ❌ Empty Input
        if(cityName === ""){

            alert("Please enter city name");
            return;

        }



        // 🔑 API Key
        const apiKey =
        "7912cc2c39eb73c0eb195e6d1c3e176e";



        // 🌍 API URL
        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;



        // 📡 Fetch Data
        const response =
        await fetch(url);



        // 📦 Convert JSON
        const data =
        await response.json();



        console.log(data);



        // ❌ City Not Found
        if(data.cod == "404"){

            alert("City Not Found ❌");
            return;

        }



        // 🌡 Temperature Update
        temp.textContent =
        Math.round(data.main.temp) + "°C";



        // ☁ Weather Text
        weatherText.textContent =
        data.weather[0].main;



        // 💨 Wind
        wind.textContent =
        data.wind.speed + " km/h";



        // 💧 Humidity
        humidity.textContent =
        data.main.humidity + "%";



        // 🌍 Pressure
        pressure.textContent =
        data.main.pressure + " hPa";



        // 🌤 Weather Condition
        const condition =
        data.weather[0].main;



        // ☀ Sunny
        if(condition === "Clear"){

            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/869/869869.png";

        }



        // 🌧 Rain
        else if(condition === "Rain"){

            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";

        }



        // ⛅ Clouds
        else if(condition === "Clouds"){

            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/414/414825.png";

        }



        // ❄ Snow
        else if(condition === "Snow"){

            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/642/642102.png";

        }

    }



    // ❌ Error
    catch(error){

        alert("Something went wrong ❌");

    }

}



// 🔘 Button Click
searchBtn.addEventListener(
    "click",
    getWeather
);



// ⌨ Enter Key Support
cityInput.addEventListener(
    "keypress",
    function(e){

        if(e.key === "Enter"){

            getWeather();

        }

    }
);