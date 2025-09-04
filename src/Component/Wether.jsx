import React, { useEffect, useState } from 'react'
import './Wether.css'
import search from '../assets/search.png'
import sun from '../assets/clear.png'
import humidity from '../assets/humidity.png'
import windspeed from '../assets/wind.png'
import cloud from '../assets/cloud.png'
import drizzle from '../assets/drizzle.png'
import rain from '../assets/rain.png'
import snow from '../assets/snow.png'
 
const Wether = () => {
    
    const apikey='191819b3043944d1576e946d8435dba0'
    const[save,setSave]=useState(null);
    const[place,setPlace]=useState('');
    const icon={
        "01d":sun,
        "01n":sun,
        "02d":cloud,
        "02n":cloud,
        "03d":cloud,
        "03n":cloud,
        "04d":drizzle,
        "04n":drizzle,
        "09d":rain,
        "09n":rain,
        "10d":rain,
        "10n":rain,
        "13d":snow,
        "13n":snow,

    }


    useEffect(()=>{
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=nandyal&units=metric&appid=${apikey}`)
        .then((res)=>res.json())
        .then((data)=>{
            console.log(data);
            setSave(data)
        })
        .catch((err)=>{
            console.log(err);
            
        })
        
    },[])

        const wether=()=>{
            if(!place) return;
            fetch(`https://api.openweathermap.org/data/2.5/weather?q=${place}&units=metric&appid=${apikey}`)
            .then((res)=>res.json())
            .then((data)=>{
                setSave(data);
                setPlace('')
            })
            .catch((err)=>{
                console.log(err);
                
            })
            
        }
     
  return (
    <>
        <div className='main'>
            <div className='inner'>
                <div className='search'>
                    <input type="text" placeholder='Search forcast ...' value={place} onChange={e=>{setPlace(e.target.value)}}/>
                    <button onClick={wether}><img src={search} alt="" /></button>
                </div>
                {save && save.main && save.weather?(
                    <>
                    
                        <div className='maindata'>
                            {save.weather && save.weather[0] && icon[save.weather[0].icon] && (
                                <img src={icon[save.weather[0].icon]} alt="weather icon" />
                            )}
                            <h2 className='temp'>{Math.round(save.main.temp)}<span>O</span>C</h2>
                            <h2>{save.name}</h2>
                        </div>
                        <div className='foot'>
                            <div className='humidty'>
                                <img src={humidity} className='hu'/>
                                <span>
                                    <p>{save.main.humidity} %</p>
                                    <p>Humidity</p>
                                </span>
                            </div>
                            <div className='windspeed'>
                                <img src={windspeed} className='wind'/>
                                <span>
                                    <p>{save.wind.speed} Km/h</p>
                                    <p>Wind speed</p>
                                </span> 
                            </div>
                        </div>
                    </>
                ) : null}
            </div>
        </div>
    </>
  )
}

export default Wether