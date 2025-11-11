import { Search, X } from 'lucide-react';
import React, { useState } from 'react'

const SearchBar = () => {

    const [searchTerm, setSearchTerm] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSearchToggle = () => {
        setIsOpen(!isOpen);
    } 

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Search Term: ", searchTerm);  
        setIsOpen(false);
        setSearchTerm("");
    }

    return (
        <div className={`flex items-center justify-center w-full transition-all duration-300 ${isOpen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"}`}>
            {isOpen ? (
                <form onSubmit={handleSearch} className='relative flex items-center justify-center w-full'>
                    <div className='relative w-1/2'>
                        <input
                            type="text"
                            placeholder='Search'
                            value={searchTerm}
                            onChange={(e) => {setSearchTerm(e.target.value)}} 
                            className='bg-gray-200 px-4 py-2 pl-2 pr-12 rounded-lg focus:outline-none w-full' />

                        {/* search tag */}
                        <button
                            type='submit'
                            className='absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600'>
                            <Search className='h-6 w-6' />
                        </button>
                    </div>
                    {/* close button */}
                    <button
                        type='button'
                        onClick={handleSearchToggle}
                        className='absolute right-4 top-1/2 -translate-y-1/2 hover:text-gray-500 transform hover:scale-110 transition-transform duration-300'>
                        <X className='h-6 w-6' />
                    </button>
                </form>
            ) : (
                <button onClick={handleSearchToggle}>
                    <Search className='h-6 w-6 hover:text-gray-500 transform hover:scale-110 transition-transform duration-300' />
                </button>)}
        </div>
    )
}

export default SearchBar 