import candlesCollectionImage from "../../assets/candlesCollection.png"
import perfumesCollectionImage from '../../assets/perfumesCollection.png'
import { Link } from "react-router-dom"
const Collections = () => {
  return (
    <section className="py-16 px-4 lg:px-35">
      <div className="container mx-auto flex flex-col md:flex-row gap-8">
        {/* candles collection */}
        <div className="relative flex-1">
          <img src={candlesCollectionImage} alt="Candles collection" className="w-full h-[500px] object-cover" />
          <div className="absolute bottom-8 left-8 bg-white bg-opacity-90 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Candles Collection
            </h2>
            <Link
              to='/collections/all ? Collection = candles'
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* perfumes collection */}
        <div className="relative flex-1">
          <img src={perfumesCollectionImage} alt="Candles collection" className="w-full h-[500px] object-cover" />
          <div className="absolute bottom-8 left-8 bg-white bg-opacity-90 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Perfumes Collection
            </h2>
            <Link
              to='/collections/all ? Collection = perfumes'
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Collections