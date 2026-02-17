import { useQuery } from "@tanstack/react-query"
import { getWeather } from "./api"
import DailyForecast from "./Components/cards/DailyForecast"
import HourlyForecast from "./Components/cards/HourlyForecast"
import CurrentForecast from "./Components/cards/CurrentForecast"

function App() {
  const {data} = useQuery({
    queryKey: ['weather'],
    queryFn: ()=>getWeather({lat:9, lon:7.5}),
  })
  return (
    <div className="flex flex-col gap-8">
      <CurrentForecast/>
      <HourlyForecast />
      <DailyForecast />
    </div>
  )
}

export default App
