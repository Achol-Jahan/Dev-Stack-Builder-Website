import React from 'react';
import Logo from '../assets/logo-text.png'

const Footer = () => {
    return (
        <div>
            <hr className='mt-[64px] border-gray-200'/>
            <div className='pt-[64px] pb-[48px] container mx-auto text-[#64748B] text-[12px]'>
            <div className='grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] justify-between items-center gap-4'>
                <div className='flex flex-col items-center md:items-start text-center md:text-left gap-[12px]'>
                    <img src={Logo} alt="" className='w-28'/>
                    <p className='max-w-[400px]'>Curated tools, technologies, and resources for developers building <br />
                    modern software.</p>
                    <ul className='text-[#475569] font-semibold flex gap-[10px]'>
                        <li>GitHub</li>
                        <li>Twitter</li>
                        <li>Linkdln</li>
                    </ul>
                </div>
                
                <div className='flex flex-col hidden md:block gap-[10px]'>
                    <h4 className='font-bold text-[#0F172A]'>PRODUCT</h4>
                    <p>Home</p>
                    <p>Technologies</p>
                    <p>Projects</p>
                </div>
                <div className='flex flex-col hidden md:block gap-[10px]'>
                    <h4 className='font-bold text-[#0F172A]'>COMPANY</h4>
                    <p>About</p>
                    <p>Contact</p>
                    <p>Careers</p>
                </div>
                <div className='flex flex-col hidden md:block gap-[10px]'>
                    <h4 className='font-bold text-[#0F172A]'>LEGAL</h4>
                    <p>Privacy Policy</p>
                    <p>Terms of Service</p>
                </div>
            </div>
            <hr className='mt-[56px] border-gray-200'/>
            <footer className='flex justify-between text-[#94A3B8] text-[12px] mt-[32px]'>
                <p>&copy; 2026 Dev Stack. All rights reserved.</p>
                <div className='flex gap-2'>
                    <p>Privacy</p>
                    <p>Terms</p>
                </div>
            </footer>
        </div>
        </div>
        

    );
};

export default Footer;