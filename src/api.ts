import axios from 'axios'
import { WeatherResponseSchema } from './schemas/weatherSchema'

const API_KEY = import.meta.env.VITE_API_KEY

export const getWeather = async ({lat,lon}: {lat:number , lon:number}) => {
    try {
        const res = await axios.get(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=imperial&exclude=minutely,alerts&appid=${API_KEY}`)
        return WeatherResponseSchema.parse(res.data)
    }catch(error){
        console.error('Error fetching weather:', error);
        console.log(import.meta.env.VITE_API_KEY)
        throw error;
    }
}