import React, { useState } from 'react'
import { FaPhoneAlt } from "react-icons/fa";
import { Logo } from '../../image';
import { NavLink } from '../../constant/Navlink';
import Darkmode from './Darkmode';
import ResponsiveMenu from './ResponsiveMenu';
import { IoIosMenu, IoMdClose } from 'react-icons/io';

const Navbar = () => {
    const [showMenu,setMenu] = useState(false);
    const handleMenuToggle = ()=> setMenu(!showMenu)
  return (
    <div className='sticky top-0 z-50'>
      <div>
        {/* top */}
        <div className='bg-secondary text-white'>
        <div className='container hidden md:flex flex items-center justify-between bg-secondary'>
            <div className='flex items-center gap-4 p-2'>
                <p><FaPhoneAlt /></p>
                <p>+977-9713563268</p>
            </div>
            <div>
                <p>Free Shipping on Orders Above Rs. 2000</p>
            </div>
        </div>
        </div>
        <div className='bg-white dark:bg-black dark:text-white'>
            <div className='container flex justify-between'>
                <img src={Logo} alt="Image" className='w-20'/>
                <div className='hidden md:flex'>
                    <ul className='flex items-center h-full gap-5'>
                        {NavLink.map((item)=>(
                            <li key={item.id} className='font-semibold text-lg hover:text-secondary duration-500'>
                                <a href={item.path} className=''>{item.name}</a>
                            </li>
                        ))}
                        <button className='bg-secondary rounded-lg px-5 py-1 font-semibold'>Shop now</button>
                        <Darkmode/>
                    </ul>
                </div>
        {/* responsive */}
                <div className='md:hidden flex items-center gap-4 px-3'>
                    <Darkmode/>
                    {showMenu ? (
                        <IoMdClose onClick={handleMenuToggle} className='text-2xl'/>
                    ):(
                        <IoIosMenu onClick={handleMenuToggle} className='text-2xl'/>
                    )}
                </div>
            </div>
        </div>
      </div>
      <ResponsiveMenu showMenu={showMenu}/>
    </div>
  )
}

export default Navbar
