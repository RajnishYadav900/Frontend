import React from 'react'
import { Logo } from '../../image'
import { NavLink } from '../../constant/Navlink'

type ResponsiveMenuprops={
  showMenu : boolean
}

const ResponsiveMenu = ({showMenu}:ResponsiveMenuprops) => {
  return (
    <div className={`${showMenu ? "left-0" : "left-[-100%]"}
    fixed top-0 z-50 bg-white dark:bg-black h-screen w-[75%] dark:text-white px-8 py-8 duration-700`}>
      <div>
        <img src={Logo} alt="image" className='w-20' />
      </div>
      <div>
        <ul className='flex flex-col gap-5'>
            {NavLink.map((item)=>(
                <li key={item.id} className="text-lg font-semibold border-b border-gray-100 dark:border-gray-800 pb-4 duration-700">
                    <a href={item.path}>{item.name}
                    </a>
                </li>
            ))}
        </ul>
      </div>
      <div className='absolute bottom-10'>
        <button className='bg-primary px-15 py-2 rounded-lg font-semibold text-xl'>Join Now</button>
      </div>
    </div>
  )
}

export default ResponsiveMenu
