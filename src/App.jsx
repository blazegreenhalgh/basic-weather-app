import { useState, useEffect, useRef } from 'react'
import WeatherCard from './components/WeatherCard'
import './App.css'



function App() {
  
  const [weatherInfo, setWeatherInfo] = useState(null)
  const [location, setLocation] = useState('null')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getWeatherInfo(location) {
      setLoading(true)
      try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=CJ874DVLKTS8429VMQ37BV7VC`)
        const data = await response.json()
        setWeatherInfo(data)
        setLoading(false)
        console.log(data)
      } catch (err) {
        console.log("ERROR")
      }
    }
    getWeatherInfo(location)
  }, [location])


  useEffect(() => {
    if (!weatherInfo) return

    let conditionString = weatherInfo.currentConditions.conditions
    let condition = 'default'
    
    conditionString.includes('cloudy') ? condition = 'cloudy' : 'default'
    
    document.body.style.backgroundImage = `url(src/assets/images/${condition}.webp)`;

  }, [weatherInfo])


  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target[0].value
    setLocation(value)
    console.log(e)
  }


  return (
    <>
      <div className='wrapper p-4 backdrop-blur-xl border border-white/30 rounded-xl'>
        <div className='bg-white p-4 h-full w-full flex flex-col gap-2 rounded-md overflow-hidden'> 
          <div className='form-container items-stretch justify-stretch flex'>
            <form
            onSubmit={(e) => handleSubmit(e)}
            className='flex gap-2 items-stretch'
            >
              <input 
              type="text"
              className='bg-gray-100 rounded-sm text-m text-black/40 py-2 px-4'
              id="city"
              placeholder="Type a city..."
              />
              <button
              type="submit"
              className='text-sm px-4 py-2 cursor-pointer bg-emerald-600 hover:bg-emerald-800 rounded-sm text-white h-auto'
              >Submit</button>
            </form>
          </div>
        <WeatherCard weatherInfo={weatherInfo} loading={loading} />
        </div>
      </div>    
    </>
  )
}

export default App


