
const request = require ("request")
const forecast = (latitude , longtitude , callBack)=>{

const url = "https://api.openweathermap.org/data/2.5/weather?lat=" + latitude +"&lon=" + longtitude+"&appid=6af5b1efd78b082bb41516a1b72ddc7c&units=metric"

request({url , json : true} , (error , response)=>{
    if(error){
  callBack("Error Has Occured" , undefined)
    }
    else if(response.body.error){
        callBack(response.body.message , undefined)
    }
    else{
        callBack(undefined ,
            {
             description :   response.body.weather[0].description ,
             temp :   response.body.main.temp ,
             main : response.body.weather[0].main
            })
    }
})

}
module.exports= forecast