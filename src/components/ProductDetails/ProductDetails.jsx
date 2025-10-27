import { useLoaderData, useParams } from "react-router";
import { FaHeart} from "react-icons/fa";
import { addToCartList, addToWishList } from "../JS/Common";
const ProductDetails = () => {
  const BookDetails = useParams();
  const BookId = parseInt(BookDetails.productId);
  const ProductData = useLoaderData();
  const Product = ProductData.find((product) => product.id === BookId);

  const {id, name, price, stock, description, specifications, rating,image } = Product;

  const handleWishList = (id) => {
    addToWishList(id);
  }
  const handleCartList = (id) => {
    addToCartList(id);
  }
  return (
    <div className="relative bg-[#9538E2] mb-72">

      <div className="text-center pt-10 pb-20">
        <h2 className="font-bold text-3xl text-white mb-4">Product Details</h2>
        <p className="text-white mb-8 max-w-2xl mx-auto">
          Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!
        </p>
      </div>

      <div className="absolute left-1/2 -bottom-50 transform -translate-x-1/2 w-full max-w-5xl px-4">
        <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">

          <figure className="md:w-1/3 flex items-center justify-center bg-gray-50 p-4">
            <img
              src={image}
              alt={name}
              className="object-contain max-h-64 md:max-h-full rounded-lg"
            />
          </figure>

          <div className="md:w-2/3 p-6 flex flex-col justify-between">

            <h2 className="text-2xl font-bold text-gray-800 flex items-center justify-between">
              {name}
            </h2>

            <div className="items-center">
              <p className="text-xl font-semibold text-gray-900">Price: {price}</p>
              <p className={`text-sm font-medium ${stock ? 'text-green-600' : 'text-red-600'}`}>
                {stock ? 'In Stock' : 'Out of Stock'}
              </p>
            </div>

            <p className="mt-4 text-gray-600">{description}</p>

            {specifications && (
              <div className="mt-4">
                <h3 className="font-semibold text-gray-800 mb-2">Specifications:</h3>
                <ul className="list-disc list-inside text-gray-700 text-sm">
                  {Object.entries(specifications).map(([key, value]) => (
                    <li key={key}>
                      <span className="capitalize font-medium">{key.replace(/_/g, ' ')}:</span> {value}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-4 text-yellow-500 font-semibold">Rating: {rating} ⭐</p>

            <div className="mt-6 flex gap-4 flex-wrap">
              <button onClick={() => handleCartList(id)} className=" bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition p-2">
                Add to Cart
              </button>
              <button onClick={() => handleWishList(id)} className="text-black border rounded-4xl p-3">
                <FaHeart/>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="h-48 md:h-32"></div>
    </div>
  );
};

export default ProductDetails;
