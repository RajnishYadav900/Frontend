import React from 'react'
import { CollectionImage2 } from '../../../image'

const About = () => {
  return (
    <div className='bg-white dark:bg-gray-800 py-10 lg:py-14'>
    <div className='container'>
        <div className='mb-10 lg:mb-16 '>
            <span className='section-btn'>Why Choose Us</span>
            <h1 className='mt-4 text-3xl md:text-4xl lg:text-5xl dark:text-white font-bold'>
                Your Trusted <span className='text-secondary'>Fashion Partner</span></h1>
        </div>

<div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center'>
    {/* left */}
    <div>
        <div className='relative'>
            <img src={CollectionImage2} alt="Image" className='max-h-[300px] lg:max-h-[500px] w-full object-cover
            rounded-xl lg:rounded-2xl shadow-2xl' />
            <div className='absolute bg-white -bottom-4 right-2 lg:-bottom-6 lg:-right-6
            bg-white dark:bg-gray-800 shadow-2xl rounded-xl lg:rounded-2xl p-4 lg:p-6'>
                <div className='flex items-center gap-4'>
                    <div className='bg-secondary h-12 w-12 flex justify-center items-center rounded-xl
                    font-bold dark:text-white'>+5</div>
                    <div>
                    <p className='font-bold dark:text-white '>Years</p>
                    <p className='text-sm text-gray-400'>Experience</p>
                    </div>
                </div>
            </div>
        </div>
    </div>


    {/* right */}
    <div className='text-justify space-y-4 lg:space-y-6 text-center'>
<h3 className='text-2xl lg:text-4xl font-bold dark:text-white'>Quality Fashion for Everyone</h3>
<p className='dark:text-white '>
    Fashion Partner We bring you the 
    latest trends in fashion at unbeatable
     prices. From casual everyday wear to elegant 
     party outflits, discover a wide range of 
     clothing and accessories for every occassion.
     Fashion Partner We bring you the 
    latest trends in fashion at unbeatable
     prices. From casual everyday wear to elegant 
     party outflits, discover a wide range of 
     clothing and accessories for every occassion.
     </p>
     <p className='dark:text-gray-500'>Fashion Partner We bring you the 
    latest trends in fashion at unbeatable
     prices. From casual everyday wear to elegant 
     party outflits, discover a wide range of 
     clothing and accessories for every occassion.
     Fashion Partner We bring you the 
    latest trends in fashion at unbeatable
     prices. From casual everyday wear to elegant 
     party outflits, discover a wide range of 
     clothing and accessories for every occassion.
     </p>

     <div className='flex items-center gap-3'>
        <button className='primary-btn'>explore Store</button>
        <button className='secondary-btn'>contact Us</button>
     </div>
    </div>
</div>

    </div>
    </div>
  )
}

export default About
