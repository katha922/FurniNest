import React from 'react'
import { Search } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { UserRound } from 'lucide-react';


const Navbar = () => {
  return (
    <div className='absolute flex justify-around w-full items-center p-6 z-20'>
      <div>
        <h1 className='text-3xl tracking-tight'>
            <span className='font-extrabold text-gray-200'>Furni</span>
            <span className='font-light text-gray-300'>Nest</span>
        </h1>
      </div>
      <div className='flex gap-8 text-gray-200'>
        <h2><a href="">Home</a></h2>
        <h2><a href="">About</a></h2>
        <h2><a href="">Product</a></h2>
        <h2><a href="">Contact</a></h2>
      </div>
      <div className='flex gap-8 text-gray-200'>
        <Search />
        <ShoppingCart />
        <UserRound />
      </div>
    </div>
  )
}

export default Navbar
