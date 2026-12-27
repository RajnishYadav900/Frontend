import React from 'react'
import { Logo } from '../../../image'
import { Categories, SocialLinks } from '../../../constant/Footer'
import { NavLink } from '../../../constant/Navlink'
import { ContactInfo } from '../../../constant/Contact'

const Footer = () => {
  return (
    <div className='bg-white dark:bg-gray-900 py-10 lg:py-14'>
     <div className='container'>
       <div className='grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-5 dark:text-white'>


        <div className='text-center lg:text-start space-y-3 lg:space-y-5 col-span-2 lg:col-span-1'>
          <img src={Logo} alt="image"  className='w-12 lg:w-16 mx-auto lg:mx-0'/>
          <p className='text-gray-400 text-sm lg:text-base'>Your one-stop destination for trendy fashion.
            Qulaity meets style.
          </p>

          <div className='flex gap-2 lg:gap-3 justify-center md:justify-start'>
            {SocialLinks.map((item)=>(
              <a  key={item.id} href={item.link}
              className='w-8 h-8 lg:h-9 lg:w-9 bg-gray-800 rounded-xl flex justify-center items-center
              hover:bg-secondary'>
                <item.icon className='dark:text-white'/>
              </a>

            ))}
          </div>
        </div>

        {/* quick */}
        <div className='text-center lg:text-left'>
          <h3 className='capitalize font-bold text-base lg:text-lg mb-3 lg:mb-4'>Quick Links</h3>
          <ul className='space-y-1.5 lg:space-y-2'>
            {NavLink.map((item)=>(
           <li key={item.id} className='text-gray-400 hover:text-secondary duration-300 text-sm lg:text-base'>
            <a href={item.path}>{item.name}</a>
           </li>
            ))}
          </ul>
        </div>

        {/* category */}
        <div>
          <h3 className='capitalize font-bold text-base lg:text-lg mb-3 lg:mb-4'>Categories</h3>
          <ul className='space-y-1.5 lg:space-y-2'>
            {Categories.map((item)=>(
              <li key={item.id} className='text-gray-400 hover:text-secondary duration-300 text-sm lg:text-base'>{item.name}</li>
            ))}
          </ul>
        </div>

        {/* contact info */}
        <div>
          <h3 className='capitalize font-bold text-base lg:text-lg mb-3 lg:mb-4'>Contact Info</h3>
          <ul className='space-y-1.5 lg:space-y-2'>
            {ContactInfo.map((item)=>(
              <li key={item.id} className='text-gray-400 hover:text-secondary duration-300 text-sm lg:text-base'>{item.value}</li>
            ))}
          </ul>
        </div>
       </div>

       <div className='dark:text-white border-t border-gray-800 text-center mt-8 lg:mt-10 p-4 lg:p-6
       text-sm lg:text-base'>
        <p>&copy;{new Date().getFullYear()} Fashion Store. All rights reserved.</p>
       </div>
     </div>
    </div>
  )
}

export default Footer
