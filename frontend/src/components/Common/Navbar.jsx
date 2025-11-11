import { Menu, ShoppingCart, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from './SearchBar'
import CartDrawer from '../Layout/CartDrawer'

const Navbar = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [navDrawerOpen, setNavDrawerOpen] = useState(false);

    const toggleCartDrawer = () => {
        setDrawerOpen(!drawerOpen);
    }

    const toggleNavDrawer = () => {
        setNavDrawerOpen(!navDrawerOpen);
    }

    return (
        <>
            <nav className='container mx-auto flex items-center justify-between py-4 px-6'>
                {/* Left - logo */}
                <Link to="/" className='text-[#C18D34] text-2xl font-medium'>Ember</Link>

                {/* Center - navigation links */}
                <div className='hidden md:flex space-x-6'>
                    <div className="candles inline-block group">
                        <Link
                            to="#"
                            className="text-transparent bg-clip-text bg-linear-to-r from-[#50403b] to-[#8e7d77] bg-size-[300%_100%] bg-left group-hover:bg-right transition-all duration-500 text-sm font-medium uppercase"
                        >
                            Candles
                        </Link>
                        <div className="h-px bg-[#8e7d77] w-0 group-hover:w-full transition-all duration-500"></div>
                    </div>
                    <div className="perfumes inline-block group">
                        <Link
                            to="#"
                            className="text-transparent bg-clip-text bg-linear-to-r from-[#50403b] to-[#8e7d77] bg-size-[300%_100%] bg-left group-hover:bg-right transition-all duration-500 text-sm font-medium uppercase"
                        >
                            Perfumes
                        </Link>
                        <div className="h-px bg-[#8e7d77] w-0 group-hover:w-full transition-all duration-500"></div>
                    </div>
                    <div className="aromatherapy inline-block group">
                        <Link
                            to="#"
                            className="text-transparent bg-clip-text bg-linear-to-r from-[#50403b] to-[#8e7d77] bg-size-[300%_100%] bg-left group-hover:bg-right transition-all duration-500 text-sm font-medium uppercase"
                        >
                            Aromatherapy
                        </Link>
                        <div className="h-px bg-[#8e7d77] w-0 group-hover:w-full transition-all duration-500"></div>
                    </div>
                    <div className="gifts inline-block group">
                        <Link
                            to="#"
                            className="text-transparent bg-clip-text bg-linear-to-r from-[#50403b] to-[#8e7d77] bg-size-[300%_100%] bg-left group-hover:bg-right transition-all duration-500 text-sm font-medium uppercase"
                        >
                            Gifts
                        </Link>
                        <div className="h-px bg-[#8e7d77] w-0 group-hover:w-full transition-all duration-500"></div>
                    </div>
                </div>

                {/* Right - icons */}
                <div className='text-[#50403b] flex items-center space-x-3'>
                    <Link to="/profile"><User className='h-6 w-6 hover:text-[#8e7d77] transform hover:scale-110 transition-transform duration-300' /></Link>
                    <button
                        onClick={toggleCartDrawer}
                        className='relative hover:text-[#8e7d77] transform hover:scale-110 transition-transform duration-300'>
                        <ShoppingCart className='h-6 w-6' />
                        <span className='absolute -top-1 bg-[#C18D34] text-white text-xs rounded-full px-1.5 py-0.5'>4</span>
                    </button>

                    {/* search bar*/}
                    <div className='overflow-hidden'>
                        <SearchBar />
                    </div>


                    {/* Search: for smaller screens */}
                    <button onClick={toggleNavDrawer} className='md:hidden'>
                        <Menu className='h-6 w-6 hover:text-[#8e7d77] transform hover:scale-110 transition-transform duration-300' />
                    </button>
                </div>
            </nav>
            <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />

            {/* mobile navigation */}
            <div
                className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${navDrawerOpen ? "translate-x-0" : "-translate-x-full"}`}>

                {/* close button */}
                <div className='flex justify-end p-4'>
                    <button onClick={toggleNavDrawer}>
                        <X
                            className='h-6 w-6 hover:text-[#8e7d77] transform hover:scale-110 transition-transform duration-300' />
                    </button>
                </div>

                {/* mobile navbar */}
                <div className='p-4'>
                    <h2 className='text-xl font-semibold mb-4'>Menu</h2>
                    <nav className='space-y-3'>
                        <Link
                            to=""
                            onClick={toggleNavDrawer}
                            className='block text-gray-600 hover:text-black hover:cursor-pointer'
                        >
                            Candles
                        </Link>
                        <Link
                            to=""
                            onClick={toggleNavDrawer}
                            className='block text-gray-600 hover:text-black hover:cursor-pointer'
                        >
                            Perfumes
                        </Link>
                        <Link
                            to=""
                            onClick={toggleNavDrawer}
                            className='block text-gray-600 hover:text-black hover:cursor-pointer'
                        >
                            Aromatherapy
                        </Link>
                        <Link
                            to=""
                            onClick={toggleNavDrawer}
                            className='block text-gray-600 hover:text-black hover:cursor-pointer'
                        >
                            Gifts
                        </Link>
                    </nav>
                </div>
            </div>
        </>
    )
}

export default Navbar