import React, { useState } from 'react'

export const App = () => {

  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  let calcBmi =(e) =>{
    e.preventDefault();
    let w = Number(weight);
    let h = Number(height);
    if( weight === "" || height===""){
      alert("Please fill all the values");
     }
    else if (!w || !h) {
       alert("Please enter valid weight and height!");
       return;
     }
     
    else{
      let bmi = (weight/(height*height)*703);
      setBmi(bmi.toFixed(1));
      if(bmi<25){
        setMessage("You are underweight!");
      }
      else if(bmi>25 && bmi<30){
        setMessage("You are a healthy weighted person")
      }
      else{
        setMessage("You are overweight");
      }
    }
  }
  let reload =()=>{
    window.location.reload();
  }

  return (
    <div className='app'>
      <div className="container">
        <h2>BMI calculator</h2>
        <form onSubmit={calcBmi}>
          <div>
            <label>Weight (ibs)</label>
            <input 
            type="text" 
            placeholder='Enter weight value' 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div>
            <label>height (in)</label>
            <input 
            type="text" 
            placeholder='Enter weight value' 
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <div>
            <button className='btn' type='submit'>Submit</button>
            <button className='btn btn-outline'  type='submit' onClick={reload}>Reload</button>
          </div>
          <div className="center">
            <h3>Your BMI is: {bmi}</h3>
            <p>{message}</p>
          </div>
        </form>
      </div>
    </div>
  )
}
