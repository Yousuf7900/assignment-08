import { Link } from "react-router";

const Product = ({ product }) => {
  const {id, name, image, price } = product;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <figure className="flex justify-center p-4 bg-gray-50">
        <img
          className="max-w-[280px] max-h-[200px] object-contain rounded-xl"
          src={image}
          alt={name}
        />
      </figure>
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
        <p className="text-gray-600 mt-2 text-left">Price: ${price}</p>
        <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
          <Link to={`/product/${id}`}>View Details</Link>
        </button>
      </div>
    </div>
  );
};

export default Product;
