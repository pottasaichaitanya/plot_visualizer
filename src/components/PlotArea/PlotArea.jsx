import './PlotArea.css'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


const PlotArea = ({ plotData }) => {
  return (
    <div className="plot-area-container">
        <h1>Plot Area</h1>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={plotData}>
        <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="X" label={{ value: 'X', position: 'insideBottom', offset: -5 }} />
  <YAxis dataKey="Y" label={{ value: 'Y', angle: -90, position: 'insideLeft', offset: 0 }} />
        <Tooltip />
        <Line type="linear" dataKey="Y" stroke="#8884d8" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
    </div>
  )
}

export default PlotArea
