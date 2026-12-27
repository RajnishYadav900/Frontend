import React from 'react'
import { BannerImage } from '../../../image'

const Banner = () => {
    return (
        <div className='relative h-[500px] md:h-[600px]'>
            <img src={BannerImage} alt="image" className='h-full w-full object-cover absolute' />

            <div>
                <div className='absolute inset-0 bg-white/10 dark:bg-black/30'>
                    <div className='container h-full flex items-center'>
                       <div className='text-white space-y-3'>
                        <div>
                            <span className='capitalize bg-secondary px-9 py-2 rounded-full'>New Arrivals 2026</span>
                        </div>
                        <h1 className='text-3xl font-bold lg:text-5xl'>Discover Your Perfect Style</h1>
                        <p className='text-gray-600 dark:text-gray-400 text-sm lg:text-lg mx-auto lg:mx-0'>explore our latest collection of trendy fashion. Quality meets affordability.</p>

                        <div className='flex flex-col sm:flex-row gap-3'>
                            <button className='bg-secondary px-5 py-2 capitalize rounded-md font-medium duration-500'>shop now</button>
                            <button className='px-5 py-2 border-2 border-white text-white rounded-md hover:bg-white dark:hover:text-black duration-500 text-sm md:text-base'>view collection</button>
                        </div>
                       </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner
