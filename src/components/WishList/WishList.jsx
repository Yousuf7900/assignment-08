const WishList = ({ gadget, handleDeleteFromWishList, addToCartFromWishList }) => {
  const { id, name, price, description, image } = gadget;

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-4 w-full flex items-center justify-between border hover:shadow-lg transition">
      
      <div className="w-1/5 flex justify-center">
        <img
          src={image}
          alt={name}
          className="w-24 h-24 object-cover rounded-lg"
        />
      </div>
      <div className="w-3/5 text-left px-4">
        <h3 className="text-xl font-semibold text-[#9538E2]">{name}</h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{description}</p>
        <p className="text-lg font-semibold mt-2">Price: ${price}</p>
        <button
          onClick={() => addToCartFromWishList(id)}
          className="mt-2 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition"
        >
          Add to Cart
        </button>
      </div>
      <div className="w-1/5 flex justify-end">
        <button
          onClick={() => handleDeleteFromWishList(id)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default WishList;
