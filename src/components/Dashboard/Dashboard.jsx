import { useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { addToCartFromWish, getStoredCartList, getStoredWishList, itemRemoveFromCartList, itemRemoveFromWishList } from "../JS/Common";
import Cart from "../Cart/Cart";
import WishList from "../WishList/WishList";
import tick from '../../assets/Group.png';

const Dashboard = () => {
  const gadgets = useLoaderData();
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [purchaseTotal, setPurchaseTotal] = useState(0);

  const [showCart, setShowCart] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const storedCartList = getStoredCartList();
    const storedCartListInt = storedCartList.map(id => parseInt(id));
    const matchedCartList = gadgets.filter(gadget => storedCartListInt.includes(gadget.id));
    setCart(matchedCartList);
  }, [gadgets]);

  useEffect(() => {
    const storedWishList = getStoredWishList();
    const storedWishListInt = storedWishList.map(id => parseInt(id));
    const matchedWishList = gadgets.filter(gadget => storedWishListInt.includes(gadget.id));
    setWishlist(matchedWishList);
  }, [gadgets]);

  const handleDeleteFromCart = (id) => {
    itemRemoveFromCartList(id);
    setCart(cart.filter(gadget => gadget.id !== id));
  };

  const handleDeleteFromWishList = (id) => {
    itemRemoveFromWishList(id);
    setWishlist(wishlist.filter(gadget => gadget.id !== id));
  };

  const addToCartFromWishList = (id) => {
    addToCartFromWish(id);
    const storedCartList = getStoredCartList();
    const storedCartListInt = storedCartList.map(id => parseInt(id));
    const matchedCartList = gadgets.filter(gadget => storedCartListInt.includes(gadget.id));
    setCart(matchedCartList);
  };

  const handleSortByPrice = () => {
    const sortedCart = [...cart].sort((a, b) => {
      const priceA = parseFloat(a.price.replace(/,/g, '')) || 0;
      const priceB = parseFloat(b.price.replace(/,/g, '')) || 0;
      return priceB - priceA;
    });
    setCart(sortedCart);
  };

  const totalCost = cart.reduce((sum, gadget) => sum + (parseFloat(gadget.price.replace(/,/g, '')) || 0), 0);

  const handlePurchase = () => {
    setPurchaseTotal(totalCost);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    cart.forEach(gadget => itemRemoveFromCartList(gadget.id));
    setCart([]);
    navigate("/");
  };

  return (
    <div className="flex flex-col items-center justify-center text-center text-white">
      <div className="w-full bg-[#9538E2] py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-3">Dashboard</h2>
          <p className="text-lg">
            Explore the latest gadgets that will take your experience to the next level.
            From smart devices to the coolest accessories, we have it all!
          </p>
        </div>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => setShowCart(true)}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              showCart ? "bg-white text-[#9538E2]" : "bg-purple-100 text-white hover:bg-purple-200"
            }`}
          >
            Cart
          </button>
          <button
            onClick={() => setShowCart(false)}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              !showCart ? "bg-white text-[#9538E2]" : "bg-purple-100 text-white hover:bg-purple-200"
            }`}
          >
            Wishlist
          </button>
        </div>
      </div>

      <div className="w-full bg-white text-gray-800 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {showCart ? (
            <div className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 pb-4">
                <h2 className="text-3xl font-semibold">Cart</h2>
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <p className="text-lg font-medium">
                    <span className="font-semibold">Total cost: $</span>{totalCost.toFixed(2)}
                  </p>
                  <div className="flex gap-3">
                    <button onClick={handleSortByPrice} className="px-4 py-2 bg-purple-100 text-[#9538E2] rounded-lg font-medium hover:bg-purple-200 transition">Sort by Price</button>
                    <button
                      onClick={handlePurchase}
                      disabled={totalCost === 0}
                      className={`px-4 py-2 rounded-lg font-medium transition ${totalCost === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#9538E2] text-white hover:bg-purple-700'}`}
                    >
                      Purchase
                    </button>
                  </div>
                </div>
              </div>

              <div className="py-10 text-center text-gray-500">
                {cart.map(gadget => <Cart key={gadget.id} gadget={gadget} handleDeleteFromCart={handleDeleteFromCart} />)}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-semibold text-[#9538E2] pb-4">Wishlist</h2>
              <div className="py-10 text-center text-gray-500">
                {wishlist.map(gadget => <WishList key={gadget.id} addToCartFromWishList={addToCartFromWishList} gadget={gadget} handleDeleteFromWishList={handleDeleteFromWishList} />)}
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-[#9538E2] p-6 rounded-lg max-w-sm w-full text-center shadow-lg">
            <h2 className="text-white text-2xl font-bold mb-4">Payment Successful</h2>
            <hr className="border-white/50 mb-4" />
            <img src={tick} alt="Success Tick" className="mx-auto mb-4 w-20 h-20" />
            <h3 className="text-xl font-bold mb-4 text-white">Thank you for your purchase!</h3>
            <p className="mb-6 text-white">Total amount: ${purchaseTotal.toFixed(2)}</p>
            <button
              onClick={handleCloseModal}
              className="px-6 py-2 bg-white text-[#9538E2] rounded-lg font-medium hover:bg-gray-200 transition mx-auto block"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
