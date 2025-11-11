import { Trash2 } from "lucide-react"

const CartContent = () => {
    const cartProducts = [
        {
            productId: 1,
            name: "Spiral Candle",
            color: "white",
            quantity: 2,
            price: 30,
            image: "https://th.bing.com/th/id/OIP.zkmugn7_TBY30swCcNY17AHaHa?w=189&h=189&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
        },
        {
            productId: 2,
            name: "Spiral Candle",
            color: "red",
            quantity: 1,
            price: 15,
            image: "https://th.bing.com/th/id/OIP.3NAb1FqOwroGVglzDNimkwHaJQ?w=151&h=189&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
        }
    ]
    return (
        <div>
            {cartProducts.map((product, index) => (
                <div
                    key={index}
                    className="flex items-start justify-between py-4 border-b"
                >
                    {/* product */}
                    <div className="flex items-start">

                        {/* image */}
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-20 h-20 object-cover rounded-md mr-4"
                        />

                        {/* specifications */}
                        <div>
                            <h3>{product.name}</h3>
                            <p className="text-sm text-gray-500">
                                color: {product.color}
                            </p>

                            {/* quantity buttons */}
                            <div className="flex items-center mt-2">
                                <button className="border rounded px-2 py-1 text-xl font-medium w-8">
                                    -
                                </button>
                                <span className="mx-4">{product.quantity}</span>
                                <button className="border rounded px-2 py-1 text-xl font-medium w-8">
                                    +
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* price and remove item */}
                    <div className="flex flex-col items-center justify-center gap-3">
                        <p>$ {product.price}</p>
                        <button>
                            <Trash2 className="h-6 w-6 text-red-600"/>
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CartContent  