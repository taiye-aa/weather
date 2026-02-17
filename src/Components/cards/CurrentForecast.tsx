import { useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from '../../api'
import Card from './Card'
import WeatherIcon from '../WeatherIcon'

type Props = {}

const CurrentForecast = ({ }: Props) => {
    const { data } = useSuspenseQuery({
        queryKey: ['weather'],
        queryFn: () => getWeather({ lat: 9, lon: 7.5 }),
    })
    return (
        <Card title="Current Weather">
            <div className='flex flex-col items-center'>
                <div className='flex flex-col gap-2 items-center'>
                    <h2 className='text-6xl font-semibold text-center'>
                        {Math.round(data.current.temp)}°F
                    </h2>
                    <WeatherIcon className='size-14' src={data.current.weather[0].icon}/>
                    <h3 className='capitalize text-xl'>
                        {data.current.weather[0].description}
                    </h3>
                </div>
                <div className='flex flex-col gap-2'>
                    <p className='text-xl text-center'>Local Time:</p>
                    <h3 className='text-4xl font-semibold'>
                        {new Intl.DateTimeFormat('en-US',{
                            hour:'2-digit',
                            minute: '2-digit',
                            hour12:true,
                            timeZone:data.timezone
                        }).format(new Date(data.current.dt *1000))}
                    </h3>
                </div>
                <div className='flex justify-between'>
                        <div className='flex flex-col gap-2'>
                            <p>Feels Like:</p>
                            <p>
                                {Math.round(data.current.feels_like)}°F
                            </p>
                        </div>
                </div>
            </div>
        </Card>
    )
}

export default CurrentForecast