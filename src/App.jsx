import PlotArea from "./components/PlotArea/PlotArea"
import SideArea from "./components/SideArea/SideArea"
import './App.css'

import { useState } from "react"
const App = () => {
  const [plotData, setPlotData] = useState([]);
  return (
    <div >
      <h1>Equation Plotter</h1>
      <div className="app-container">
        <SideArea setPlotData={setPlotData}/>
        <PlotArea plotData={plotData}/> 
      </div>
    </div>
  )
}

export default App




