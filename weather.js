document.addEventListener('DOMContentLoaded', () => {   // ensures all html is loaded before js runs
    // stores refernce to html elements
    const cityinput=document.getElementById('city-input');
    const getweatherbtn=document.getElementById('get-weather-btn');
    const weatherinfo=document.getElementById('weather-info');
    const citynamedisplay=document.getElementById('city-name');
    const gettemperaturedisplay=document.getElementById('temperature');
    const getdescriptiondisplay=document.getElementById('description');
    const errormessage=document.getElementById('error-message');

    const API_KEY= "0905a4d2794dd55f8f2276a2f8df3109";

    getweatherbtn.addEventListener('click',async()=>{ // async is used becoz without it we cant use await
        const city=cityinput.value.trim();
        if(!city) return;
        // remeber the below two things
        // 1. it may throw an error
        // 2. server/database is always in another continent
        try {
            const weatherData= await fetchWeatherdata(city) // used await bcoz it may take sometime 
            displayweatherdata(weatherData);
        } catch (error) {
            showerror()
        }
    });
    async function fetchWeatherdata(city){
        //gets the data
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        const response= await fetch(url);
        console.log(typeof response);
        console.log("Response:", response.json());
        if(!response.ok){ //.ok is a boolean value
            throw new Error("City not found");
        }
        const data=await response.json(); // converting to json format
        return data;
    }
    function displayweatherdata(data){
        //display
        console.log(data);
        const{name,main,weather}=data;
        citynamedisplay.textContent=name;
        gettemperaturedisplay.textContent=`Temperature: ${main.temp} °C`;
        getdescriptiondisplay.textContent=`Weather: ${weather[0].description}`;

        //unlock the hidden class
        weatherinfo.classList.remove('hidden');
        errormessage.classList.add('hidden');
    }
    function showerror(){
        weatherinfo.classList.add('hidden');
        errormessage.classList.remove('hidden');
    }
});