import React from 'react'




function WeatherCard({weatherInfo, loading}) {
    return (
        <div className='bg-gray-100 rounded-sm p-4 flex flex-col w-full'>
        {loading ? <LoadingState /> : <WeatherContent weatherInfo={weatherInfo}/>}
        </div>
    )
}

function LoadingState() {
    return <h1>Loading...</h1>
}

function WeatherContent({weatherInfo}) {
    let city = weatherInfo?.address
    city = city[0].toUpperCase() + city.slice(1)
    let feelsLike = weatherInfo?.currentConditions?.feelslike

    return (        
    <>
       
        <h1>Weather in {city} </h1>
        <p> {city} feels like: {feelsLike}f</p>
    </>
    )
}




export default WeatherCard