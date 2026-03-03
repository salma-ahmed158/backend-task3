
const express = require("express")
var  hbs = require("hbs")
const path = require("path")

const geocode = require("./weather_data/geocode")
const forecast = require("./weather_data/forecast")

const app = express()
const port = process.env.PORT || 3000
const partialspath = path.join(__dirname , "../temp/partials") 
const viewDirctory = path.join(__dirname , "../temp/views")
const publicPath = path.join(__dirname , '../public')


hbs.registerPartials(partialspath)
app.set('views' , viewDirctory)
app.set('view engine' , 'hbs')
app.use(express.static(publicPath))


hbs.registerHelper("eq" , function(a,b){
   return a===b;
})
app.get('/' , (req , res)=>{
     res.render('index' )
        
})

app.get('/weather', (req , res)=>{
   if(!req.query.address){
      return res.send({
         error :"please enter a country name"
      })
   }
   geocode(req.query.address , (error , data)=>{
      if(error){
         return res.send( {error})
      }
      forecast(data.latitude , data.longtitude , (error , weatherData)=>{
        if(error){
          return res.send( {error})
         }res.send( 
            {
               country : data.country,
               latitude : data.latitude,
               longtitude : data.longtitude,
               description : weatherData.description,
               temp : weatherData.temp,
               weatherMain : weatherData.main
            }
         )
      }
   )
   })
})


    app.use ((req , res)=>{
   res.status(404).render('404',{
            title : '404',
            errorMsg : 'page not found'
   })
})
 app.listen(port , ()=>{
        console.log("app is listening")
    })
