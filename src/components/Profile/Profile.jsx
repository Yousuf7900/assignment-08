import React from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  return (
    <div className="max-w-xl mx-auto my-10 p-6 bg-gray-100 rounded-lg">
      <h2 className="text-2xl font-bold text-[#9538E2] mb-6">My Profile</h2>
      <div className="mb-4 p-4 bg-blue-50 rounded border">
        <h3 className="font-semibold text-[#9538E2] mb-2">User Information</h3>
        <div className='text-gray-600'>
            <p><strong>Name:</strong> Mr. John Wick</p>
        <p><strong>Email:</strong> john@maramari.com</p>
        <p><strong>Phone:</strong> +880123456789</p>
        </div>
      </div>
      <div className="mb-4 flex gap-4">
        <Link to="/dashboard">
          <button className="px-4 py-2 bg-[#9538E2] text-white rounded hover:bg-purple-700 transition">
            View Cart
          </button>
        </Link>
        <Link to="/dashboard">
          <button className="px-4 py-2 bg-purple-100 text-[#9538E2] rounded hover:bg-purple-200 transition">
            View Wishlist
          </button>
        </Link>
      </div>
      <div className="mb-4 p-4 bg-white rounded border">
        <h3 className="font-semibold text-[#9538E2] mb-2">Order History</h3>
        <ul className="list-disc list-inside text-gray-700">
          <li>Order #1234 - Delivered</li>
          <li>Order #5678 - Pending</li>
        </ul>
      </div>
      <Link to='/'>      <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">
        Logout
      </button></Link>
    </div>
  );
};

export default Profile;
