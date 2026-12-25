import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)
 

export function  DoughnoutChart({data}) {
    if(!data || !data.datasets){
        return null;
    }
  return <Doughnut data={data}/>
}