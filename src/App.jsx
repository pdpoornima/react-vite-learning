import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Student from './components/student';
import Trainer from './components/Trainer';
const name="Anvi";
const skill="Developer";
const experience=1;
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
       
        {/*<p>Status: {experience===0?"Beginner":"Experienced"}</p>*/}
        <Student name="Anvi" skill="Developer"></Student>
        <Student name="Annu"  skill="Developer"/>
        <Student name="Sanu" skill="Developer"/>
        <Trainer></Trainer>
      
      
    </>
  )
}

export default App
