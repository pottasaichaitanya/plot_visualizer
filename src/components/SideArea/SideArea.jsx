import {useState,useEffect} from 'react'

import './Side.css'
const SideArea = ({setPlotData}) => {
  const [equation, setEquation] = useState("y=aX+b");
  const [a, setA] = useState(1);    
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  const [showc,setShowC] = useState(false);
  const [xRange, setXRange] = useState({ min: -10, max: 10 });
  function showEquation(){
    if(equation==="y=aX+b"){
      return `y=(${a})X+(${b})`;
    }
    else if(equation==="y=aX^2+bX+c"){
      return `y=(${a})X^2+(${b})X+(${c})`;
    }
    else{
      return `y=(${a})X^3+(${b})X^2+(${c})X`;
    }
  };

  useEffect(() => {
    const data= Array.from({length: 100}, (_, i) =>{ 
    const X=Number((xRange.min + (i * (xRange.max - xRange.min) / 99)).toFixed(2));
    if(equation === "y=aX+b") {
      return {X:X, Y:a * X + b};
    }
    else if(equation === "y=aX^2+bX+c") {  
        return {X:X, Y:a * X ** 2 + b * X + c}  ;
    }
    else{
        return {X:X, Y:a * X ** 3 + b * X ** 2 + c * X};
    }
  });
    setPlotData(data);
  }, [a,b,c,xRange,equation]);

  return (
    <div>
    <div className='plot-parameters'>
      <h1>Parameters</h1>
      <>
      <label>
        <b>Select the Equation</b>
      </label>
      </>
      <select name="equation" value={equation} onChange={(e) => {setEquation(e.target.value)
        if (e.target.value === "y=aX+b") {
          setShowC(false);
        } else {
          setShowC(true);
        }
      }}>
        <option value="y=aX+b">y=aX+b</option>
        <option value="y=aX^2+bX+c">y=aX^2+bX+c</option>
        <option value="y=aX^3+bX^2+cX">y=aX^3+bX^2+cX</option>
      </select>
      
      <div className='range-inputs'>
        <label>
          a: <input type="range" min="-10" max="10" step="0.1" value={a} onChange={e => setA(Number(e.target.value))} /> {a}
        </label>
        <br />
        <label>
          b: <input type="range" min="-10" max="10" step="0.1" value={b} onChange={e => setB(Number(e.target.value))} /> {b}
        </label>
        <br />
       {showc &&  <label>
          c: <input type="range" min="-10" max="10" step="0.1" value={c} onChange={e => setC(Number(e.target.value))} /> {c}
        </label>}
        <br />
        <div style={{marginTop: '1em'}}>
          <label>
            x-axis min: <input type="number" value={xRange.min} min={-100} max={xRange.max-1} onChange={e => setXRange(r => ({...r, min: Number(e.target.value)}))} style={{width: '60px'}} />
          </label>
          <span style={{margin: '0 10px'}}></span>
          <label>
            x-axis max: <input type="number" value={xRange.max} min={xRange.min+1} max={100} onChange={e => setXRange(r => ({...r, max: Number(e.target.value)}))} style={{width: '60px'}} />
          </label>
          <div>Current x-axis range: [{xRange.min}, {xRange.max}]</div>
        </div>
      </div>
      <p><b>Selected Equation:</b> {showEquation()}</p>
    </div>
    </div>
  );
}

export default SideArea
