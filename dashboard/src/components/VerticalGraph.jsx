import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
 

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top'  
    },
    title: {
      display: true,
      text: 'Holdings'
    }
  }
}

 

export function VerticalGraph({data}) {
    if(!data || !data.datasets){
        return null;
    }
  return (
    <div style={{maxWidth:"850px", margin:"40px auto"}}>
    <Bar
      options={options}
      data={data}
    />
    </div>
  )
}