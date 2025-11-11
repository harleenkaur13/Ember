import { X } from 'lucide-react';
import CartContent from '../Cart/CartContent';

const CartDrawer = ({drawerOpen, toggleCartDrawer}) => {

    return (
        
        <div className={`fixed top-0 right-0 w-3/4 sm:w=1/2 md:w-120 h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}>
            {/* close button */}
            <div className='flex justify-end p-4'>
                <button onClick={toggleCartDrawer}>
                    <X className='h-6 w-6 hover:text-gray-500 transform hover:scale-110 transition-transform duration-300'/>
                </button>
            </div>
            {/* Cart contents */}
            <div className='grow p-4 overflow-y-auto'>
                <h2 className='text-xl font-semibold mb-4'>Your cart</h2>
                {/* component for cart contents */}
                <CartContent/>
            </div>

            {/* Checkout button */}
            <div className='p-4 bg-white sticky bottom-0'>
                <button className='w-full bg-black
                 text-white py-3 rounded-lg font-semibold hover:bg-gray-900 hover:cursor-pointer transform hover:scale-102 transition-transform duration-300'>Checkout</button>
                <p className='text-sm tracking-tighter text-gray-500 mt-2 text-center'>Shipping, taxes and discounts available at checkout.</p>
            </div>
        </div>
    )
}

export default CartDrawer