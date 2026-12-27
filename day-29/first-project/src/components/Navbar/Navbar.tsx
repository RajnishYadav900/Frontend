import React, { useState } from 'react';
import { FaPhoneAlt } from 'react-icons/fa'
import { logo } from '../../image';
import { NavLink } from '../../constants/Navlink';
import Darkmode from './Darkmode';
import ResponsiveMenu from './ResponsiveMenu';
import { IoIosMenu, IoMdClose } from 'react-icons/io';

const Navbar = () => {
    const [showMenu, setMenu] = useState(false);
    const handleMenuToggle = () => setMenu(!showMenu)
    return (
        <div>
            <div>
                {/*top */}
                <div className='bg-primary text-white'>
                <div className='container hidden md:flex flex items-center justify-between bg-primary'>
                    <div className='flex items-center gap-5 p-2'>
                        <p><FaPhoneAlt /></p>
                        <p>+977-9807891434</p>
                    </div>
                    <div>
                        <p>Free Shipping on Orders Above Rs. 2000</p>
                    </div>
                </div>
                </div>


                <div className="bg-white dark:bg-black dark:text-white">
                    <div className='container flex justify-between'>
                        <img src={logo} alt="Image" className='w-20' />

                        <div className='hidden md:flex'>
                            <ul className='flex items-center h-full gap-5'>
                                {NavLink.map((item) => (
                                    <li key={item.id} className='font-semibold text-lg hover:text-primary duration-500'>
                                        <a href={item.path}>{item.name}</a>
                                    </li>
                                ))}
                                <button className='bg-yellow-500 px-5 py-1 rounded-lg font-semibold'>shop now</button>
                                <Darkmode />
                            </ul>
                        </div>
                        {/* responsive */}
                        <div >
                            <Darkmode />
                            {showMenu ? (
                                <IoMdClose onClick={handleMenuToggle} className='text-2xl' />
                            ) : (
                                <IoIosMenu onClick={handleMenuToggle} className='text-2xl' />
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <ResponsiveMenu showMenu={showMenu} />

        </div>
    );
};

export default Navbar;


