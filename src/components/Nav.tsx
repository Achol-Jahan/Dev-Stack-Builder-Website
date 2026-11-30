import React from 'react';
import Logo from "../assets/logo-text.png"

const Nav = () => {
    return (
        <div className=' sticky top-0 z-50 bg-white'>

            <nav className='flex justify-between container mx-auto text-[#475569] items-center px-4 py-4'>

            {/*mobile*/}
            <button className='md:hidden'><i className="fa-solid fa-bars"></i>
            </button>

            <div>
                <img src={Logo} alt="" className='w-36' />
            </div>
                
            <ul className='md:flex items-center gap-6'>
                <li className='text-[#DB2777] cursor-pointer'>Home</li>
                <li className='hover:text-[#D91B7E] cursor-pointer'>Technologies</li>
                <li className='hover:text-[#D91B7E] cursor-pointer'>Projects</li>
                <li className='hover:text-[#D91B7E] cursor-pointer'>About</li>
                <li className='hover:text-[#D91B7E] cursor-pointer'>Contact</li>
            </ul>

            <ul className='flex gap-2 md:gap-5 items-center'>
                <li className='cursor-pointer hover:text-[#D91B7E]'>Sign In</li>
                <li><button className="px-3 md:px-5 py-2 rounded-full  bg-[#D91B7E] text-[#FFFFFF] hover:bg-[#BE185D]">Sign Up</button></li>
            </ul>
        </nav>
        <hr className='border-gray-200'/>
        </div>
    );
};

export default Nav;