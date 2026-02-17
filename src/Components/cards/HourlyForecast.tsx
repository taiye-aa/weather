import { useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from '../../api'
import Card from './Card'
import WeatherIcon from '../WeatherIcon'

type Props = {}

const HourlyForecast = ({ }: Props) => {
    const { data } = useSuspenseQuery({
        queryKey: ['weather'],
        queryFn: () => getWeather({ lat: 9, lon: 7.5 }),
    })
    return (
        <Card title="Hourly Forecast (48 Hours)">
            <div className='flex gap-6 overflow-x-scroll'>
                {data.hourly.map(hour =>(
                    <div className='flex flex-col gap-2 items-center p-2'>
                        <p className='whitespace-nowrap'>
                            {new Date(hour.dt * 1000).toLocaleTimeString(undefined, {
                                hour:'numeric',
                                minute: '2-digit',
                                hour12: true,
                            })}
                        </p>
                        <WeatherIcon src={hour.weather[0].icon} />
                        <p>{Math.round(hour.temp)}°F</p>
                    </div>
                ))}
            </div>
        </Card>
    )
}

export default HourlyForecast