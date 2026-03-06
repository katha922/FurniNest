import React from 'react'
import bannerImg from "../assets/banner.jpg"

const Hero = () => {
  return (
    <div className='relative h-170 w-full'>
        <img src={bannerImg} alt="bannerImg" className='absolute  w-full h-full object-cover' />
        <div className='absolute inset-0 bg-black/70'></div>
            <div className='relative z-10 items-center justify-center h-full text-center py-50'>
                <div>
                    <h1 className='text-5xl font-bold mb-6 text-gray-200 leading-relaxed'>Find The Perfect Furniture <br></br>To Complete Your Home</h1>
                    <p className='text-gray-300'>Discover furniture that makes your home comfortable.</p>
                    <button className='text-gray-800 text-xl mt-10 border-2 p-2 rounded-2xl bg-gray-100'>Shop Now</button>
                </div>
            </div>
      
    </div>
  )
}

export default Hero
