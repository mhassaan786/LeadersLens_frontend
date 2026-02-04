// export default App;
import './App.css';
import logo from "./Assets/Logo.webp";
import { useNavigate } from "react-router-dom";

function App() {
let nav = useNavigate()
  const redirectLog = ()=>{
    nav("/login")
  }

  return (
    <div className='con'>
    <div className='con_row'>
    <aside>
      <img src={logo} alt='Logo'/>
    </aside>

    <main className='mainCont'>
      <h1>Welcome to AH Leader Lens 360 Feedback Tool</h1>
      <p>
      This automated platform is designed to provide comprehensive insights into your and others professional development. Your participation is crucial in fostering a culture of continuous improvement and growth within our organization.<br></br><br></br>
      <i> Please proceed to offer your valuable, honest, and constructive feedback. Your responses will remain confidential and contribute to meaningful personal and organizational development.</i>
      </p>
<div className='redirect'>
  <p>Let's begin the journey of mutual growth and success.</p>
  <button onClick={redirectLog}>LOGIN</button>
</div>
    </main>   
    </div>
<footer className='ftr'>
© 2025 AH Consulting LLC. All rights reserved
</footer>
    </div>
  );
}

export default App;