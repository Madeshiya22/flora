import React from 'react'
import 'remixicon/fonts/remixicon.css'

const navbar = () => {
    return (
        <div className='fixed z-50 w-full  top-0 flex items-center justify-between py-8 px-10'>
            <h2 className='text-3xl font-bold'>F</h2>

            <div className='flex items-center gap-50'>
                <div className='flex items-center  justify-between gap-12'>
                    <a className="navtext relative  px-0 text-2xl font-light inline-block" href="#">New</a>
                    <a className="navtext relative px-0 text-2xl font-light inline-block" href="#">About</a>
                    <a className="navtext relative px-0 text-2xl font-light inline-block" href="#">Store</a>
                    <a className="navtext relative px-0 text-2xl font-light inline-block" href="#">Search</a>
                    <a className="navtext relative px-0 text-2xl font-light inline-block" href="#">Shop</a>
                </div>
                <div className='flex items-center gap-10'>
                    <i className= "text-3xl ri-shopping-bag-3-fill"></i>
                    <i className="text-3xl ri-menu-3-line"></i>
                </div>

            </div>
        </div>
    )
}

export default navbar