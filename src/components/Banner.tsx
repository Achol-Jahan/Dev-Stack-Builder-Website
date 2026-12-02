import React from 'react';
import Banner_img from "../assets/banner-stack.png"
const Banner = () => {
    return (
        <div className='flex flex-col md:flex-row justify-between items-center container mx-auto text-[#475569] pt-[96px] pb-[112px]'>
            <div>
                <div className='text-center md:text-left'>
                <h1 className='text-[40px] md:text-[60px] text-[#0F172A] font-bold'>Build Your Ideal <br />
                <span className='bg-linear-to-r from-[#FF5722] via-[#D81B7E] to-[#7C3AED] bg-clip-text text-transparent'>Development Stack</span></h1>
                <p className='pb-10'>Explore frontend, backend, database, and tooling options,<br />
                compare them side by side, and put together the stack that fits your <br />
                next project.</p>
                </div>
                <div className='flex justify-center md:justify-start gap-3'>
                <button className='flex justify-center items-center  h-10 px-5 py-3 whitespace-nowrap rounded-lg border border-none bg-linear-to-r from-[#F97316] to-[#EC4899] text-[14px] font-semibold text-[#FFFFFF] hover:from-[#EA580C] hover:to-[#DB2777]
                hover:shadow-lg cursor-pointer'>Explore Technologies</button>
                <button className='flex justify-center items-center w-42 h-10 px-4 py-3 rounded-lg border border-gray-200 text-[14px] hover:bg-pink-50 cursor-pointer'>Learn More</button>
            </div>
            </div>
            
            <div>
                <img src={Banner_img} alt="" className='w-122' />
            </div>
        </div>
    );
};

export default Banner;