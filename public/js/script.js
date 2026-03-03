
const form = document.getElementById("weatherForm")
const input = document.getElementById("address")
const resultDiv = document.getElementById("result")
const errorp = document.getElementById("error")
document.body.classList.remove("clear" , "clouds" , "rain" , "thunderstorm")
form.addEventListener("submit" , function(e){
    e.preventDefault()
    const location = input.value 
    fetch("http://localhost:3000/weather?address=" + location).
    then(response=> response.json())
    .then(data=>{
        if(data.error){
            errorp.textContent = data.error
                document.body.className=""

            resultDiv.innerHTML=""
        }
       else{
    errorp.textContent = ""
    document.body.className=""
    let icon = ""

    if(data.weatherMain === "Clear"){
        icon = `<i class="fa-solid fa-sun icon-clear"></i>`
        document.body.classList.add("clear")
    }
    else if(data.weatherMain === "Clouds"){
        icon =`<i class="fa-solid fa-cloud icon-clouds"></i>`
        document.body.classList.add("clouds")

    }
    else if(data.weatherMain === "Rain"){
        icon = `<i class="fa-solid fa-cloud-rain icon-rain"></i>`
       document.body.classList.add("rain")

    }
    else if(data.weatherMain === "Thunderstorm"){
        icon = `<i class="fa-solid fa-bolt icon-thunder"></i>`
        document.body.classList.add("Thunderstorm")

    }

    resultDiv.innerHTML = `
        <div class="weather-box">
           
           <div class="box"><span><i class="fas fa-map-marker-alt"></i> Country : ${data.country}</span> </div>
           <div class="box"> <p class ="pdes"> <i class="fas fa-globe"></i></i> Latitude : ${data.latitude.toFixed(4)}</p> </div>
            <div class="box"> <p class ="pdes"><i class="fas fa-globe"></i></i> Longtitude : ${data.longtitude.toFixed(4)}</p> </div>
            <div class="box"> <p class ="ptemp"><i class="fas fa-thermometer-three-quarters"></i> Temperature :${data.temp} °C</p> </div>
           <div class="box"> <p class ="pdes">${ icon + ' '+data.description}</p> </div>
           

           </div>`
    
}
    })
   form.reset ()
})