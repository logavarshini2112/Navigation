import React from 'react' 
import { useNavigate } from 'react-router-dom'

 function Navbar() { 
   const navigate= useNavigate();
   function navigateTo(path){
    navigate(`${path}`);
    console.log(path);
   }
  return (
    <div id="content">

          <h2>TravelBuddy</h2>
          <li onClick={()=>{navigateTo('Home')}}>Home</li>
          <li onClick={()=>{navigateTo('About')}}>About</li>
    </div>
  )
}
 export default Navbar
