import { Facebook, Instagram, Phone, Twitter } from "lucide-react"
import { Link } from "react-router-dom"

const Footer = () => {
    return (
        <footer className='bg-[#cabeb5] py-12'>
            <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0'>

                {/* newsletter */}
                <div>
                    <h3 className='text-lg text-[#67534d] mb-4'>Newsletter</h3>
                    <p className='text-[#8e7d77] mb-4'>Be the first to hear about our new products, exclusive events and online offers.</p>
                    <p className='font-medium text-sm text-[#806c66] mb-6'>Sign up and get 10% off on your first order.</p>

                    {/* newsletter form */}
                    <form action="" className='flex'>
                        <input
                            type="text"
                            placeholder='Enter your email'
                            className='p-3 w-full text-sm border-t border-l border-b border-gray-300 rounded-l-md focus:outline-none focus:ring-gray-500 transition-all'
                            required
                        />
                        <button
                            type='submit'
                            className='bg-black text-white px-6 py-3 text-sm rounded-r-md hover:bg-gray-800  transition-all hover:cursor-pointer'
                        >
                            Subscribe
                        </button>
                    </form>
                </div>

                {/* shop links */}
                <div>
                    <h3 className='text-lg text-[#67534d] mb-4'>Shop</h3>
                    <ul className='space-y-2 text-[#806c66]'>
                        <li>
                            <Link
                                to="#"
                                className="hover:text-[#8e7d77] transition-colors"
                            >
                                Candles
                            </Link>
                        </li>
                        <li>
                            <Link
                                to='#'
                                className='hover:text-[#8e7d77] transition-colors'
                            >
                                Perfumes
                            </Link>
                        </li>
                        <li>
                            <Link
                                to='#'
                                className='hover:text-[#8e7d77] transition-colors'
                            >
                                Aromatherapy
                            </Link>
                        </li>
                        <li>
                            <Link
                                to='#'
                                className='hover:text-[#8e7d77] transition-colors'
                            >
                                Gifts
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* support links */}
                <div>
                    <h3 className='text-lg text-[#67534d] mb-4'>Shop</h3>
                    <ul className='space-y-2 text-[#806c66]'>
                        <li>
                            <Link
                                to="#"
                                className="hover:text-[#8e7d77] transition-colors"
                            >
                                Contact Us
                            </Link>
                        </li>
                        <li>
                            <Link
                                to='#'
                                className='hover:text-[#8e7d77] transition-colors'
                            >
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link
                                to='#'
                                className='hover:text-[#8e7d77] transition-colors'
                            >
                                FAQs
                            </Link>
                        </li>
                        <li>
                            <Link
                                to='#'
                                className='hover:text-[#8e7d77] transition-colors'
                            >
                                Feautures
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* follow us section */}
                <div>
                    <h3 className="text-lg text-[#67534d] mb-4">Follow Us</h3>
                    <div className="flex flex-center space-x-4 mb-6">
                        <a
                            href="https://www.facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#8e7d77] transform hover:scale-110 transition-transform duration-300"
                        >
                            <Facebook className="h-5 w-5" />
                        </a>
                        <a
                            href="https://www.instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#8e7d77] transform hover:scale-110 transition-transform duration-300"
                        >
                            <Instagram className="h-5 w-5" />
                        </a>
                        <a
                            href="https://www.twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#8e7d77] transform hover:scale-110 transition-transform duration-300"
                        >
                            <Twitter className="h-5 w-5" />
                        </a>
                    </div>
                    <p className="text-[#8e7d77]">Call Us</p>
                    <p className="text-sm">
                        <Phone className="h-5 w-5 inline-block mr-2" />
                        0123-456-789
                    </p>
                </div>

            </div>
            {/* footer bottom */}
            <div className="container mx-auto px-4 lg:px-0 pt-6">
                <p className="text-[#8e7d77] text-sm tracking-tighter text-center">
                    &copy; 2025, Ember. All Rights Reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer