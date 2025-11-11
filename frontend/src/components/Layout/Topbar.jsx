import { Facebook, Instagram, Twitter } from 'lucide-react'
import React from 'react'

const Topbar = () => {
    return (
        <div className='text-[#67534d] bg-[#cabeb5]'>
            <div className='container mx-auto flex justify-between items-center py-2 px-4'>
                <div className='hidden md:flex items-center space-x-3'>
                    <a href="" className=''><Instagram className='h-5 w-5' /></a>
                    <a href="" className=''><Twitter className='h-5 w-5' /></a>
                    <a href="" className=''><Facebook className='h-5 w-5' /></a>
                </div>
                <div className='text-sm text-center grow'>
                    <span><strong>Ember</strong>: Where flame meets feeling</span>
                </div>
                <div className='text-sm hidden md:block'>
                    <a href="tel:+1234567890">+1 (234) 567-890</a>
                </div>
            </div> 
        </div>
    )
}

export default Topbar
// ffd700