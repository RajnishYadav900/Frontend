import React, { useEffect, useState } from 'react';
import { BiSolidMoon, BiSolidSun } from 'react-icons/bi';

const Darkmode = () => {
    const [theme,setTheme] = useState(
        localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
    )
    // side work=useEffect, documentElement=all element of html
    useEffect(()=>{
       const element=document.documentElement;

       if(theme === "dark"){
        element.classList.add("dark");
        localStorage.setItem("theme","dark")
       }else{
        element.classList.remove("dark");
        localStorage.setItem("theme","light")
       }
    },[theme]);

    return (
  <>
  {theme === "dark" ? (
    <BiSolidSun onClick={()=>setTheme("light")} className='text-xl'/>
  ):(
    <BiSolidMoon onClick={()=>setTheme("dark")} className='text-xl'/>
  )}
  </>
  )
}

export default Darkmode
