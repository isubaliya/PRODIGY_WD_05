const apiKey="f0a4ea14036b6417dd1bdda0eac05c17";

let chart;

function displayWeather(data){

document.getElementById("city").innerText=data.name;

document.getElementById("temp").innerText=
Math.round(data.main.temp)+"°C";

document.getElementById("desc").innerText=
data.weather[0].description;

document.getElementById("humidity").innerText=
data.main.humidity;

document.getElementById("wind").innerText=
data.wind.speed;

document.getElementById("icon").src=
"https://openweathermap.org/img/wn/"+data.weather[0].icon+"@2x.png";

}

function getWeather(){

let city=document.getElementById("cityInput").value;

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
.then(res=>res.json())
.then(data=>{
displayWeather(data);
getForecast(city);
});

}

function getLocationWeather(){

navigator.geolocation.getCurrentPosition(position=>{

let lat=position.coords.latitude;
let lon=position.coords.longitude;

fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
.then(res=>res.json())
.then(data=>{
displayWeather(data);
getForecast(data.name);
});

});

}

function getForecast(city){

fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`)

.then(res=>res.json())

.then(data=>{

let forecastHTML="";
let temps=[];
let labels=[];

for(let i=0;i<5;i++){

let item=data.list[i*8];

let date=new Date(item.dt_txt);

forecastHTML+=`
<div class="day">
<p>${date.toDateString().slice(0,3)}</p>
<img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">
<p>${Math.round(item.main.temp)}°C</p>
</div>
`;

temps.push(item.main.temp);
labels.push(date.toDateString().slice(0,3));

}

document.getElementById("forecast").innerHTML=forecastHTML;

drawChart(labels,temps);

});

}

function drawChart(labels,temps){

if(chart) chart.destroy();

chart=new Chart(document.getElementById("weatherChart"),{

type:"line",

data:{
labels:labels,
datasets:[{
label:"Temperature °C",
data:temps,
borderWidth:2
}]
},

options:{
responsive:true
}

});

}
