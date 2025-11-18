import { ChevronLeft, ChevronRight } from 'lucide-react'
// import image from "../../assets/candlesCollection.png";

const NewArrivals = () => {
    const NewArrivals = [
        {
            _id: "1",
            name: "Sacred Sanctuary",
            price: "120",
            images: [
                {
                    url: "https://picsum.photos/500/500?random=1",
                    altText: "Sacred Sanctuary"
                }
            ]
        },
        {
            _id: "2",
            name: "Sacred Sanctuary",
            price: "120",
            images: [
                {
                    url: "https://picsum.photos/500/500?random=2",
                    altText: "Sacred Sanctuary"
                }
            ]
        },
        {
            _id: "3",
            name: "Sacred Sanctuary",
            price: "120",
            images: [
                {
                    url: "https://picsum.photos/500/500?random=3",
                    altText: "Sacred Sanctuary"
                }
            ]
        },
        {
            _id: "4",
            name: "Sacred Sanctuary",
            price: "120",
            images: [
                {
                    url: "https://picsum.photos/500/500?random=4",
                    altText: "Sacred Sanctuary"
                }
            ]
        },
        {
            _id: "5",
            name: "Sacred Sanctuary",
            price: "120",
            images: [
                {
                    url: "https://picsum.photos/500/500?random=5",
                    altText: "Sacred Sanctuary"
                }
            ]
        },
        {
            _id: "6",
            name: "Sacred Sanctuary",
            price: "120",
            images: [
                {
                    url: "https://picsum.photos/500/500?random=6",
                    altText: "Sacred Sanctuary"
                }
            ]
        },
        {
            _id: "7",
            name: "Sacred Sanctuary",
            price: "120",
            images: [
                {
                    url: "https://picsum.photos/500/500?random=7",
                    altText: "Sacred Sanctuary"
                }
            ]
        },
        {
            _id: "8",
            name: "Sacred Sanctuary",
            price: "120",
            images: [
                {
                    url: "https://picsum.photos/500/500?random=8",
                    altText: "Sacred Sanctuary"
                }
            ]
        }
    ];
    return (
        <section>
            <div className="container mx-auto text-center mb-10 relative">
                <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>
                <p className="text-lg text-gray-600 mb-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, possimus!</p>

                {/* scroll button */}
                <div className="absolute right-0 bottom-[-30px] flex space-x-2">
                    <button className="p-2 rounded border bg-white text-black">
                        <ChevronLeft className='text-2xl' />
                    </button>
                    <button className="p-2 rounded border bg-white text-black">
                        <ChevronRight className='text-2xl' />
                    </button>
                </div>
            </div>

            {/* scrollable content */}
            <div className='container mx-auto overflow-x-scroll flex space-x-6 relative'>
                {NewArrivals.map((product) => (
                    <div key={product._id} className='min-w-full sm:min-w-[50%] lg:min-w-[30%] relative'>
                        <img
                            src={product.images[0]?.url}
                            alt={product.images[0]?.altText || product.name}
                        />
                        {/* <div className='absolute bottom-0 left-0 right-0 bg-opacity-50 backdrop-blur-md text-white p-4 rounded-b-lg'>
                            <Link
                                to={`/product/${product._id}`}
                                className="block"
                            >
                                <h4 className='font-medium'>{product.name}</h4>
                                <p className='mt-1'>${product.price}</p>
                            </Link>
                        </div> */}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default NewArrivals