import { FaShoppingCart , FaHeart} from "react-icons/fa";
import { Link, useLocation } from "react-router";

const NavBar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
    const links = 
        <>
            <li>
                <Link to='/'>Home</Link>
            </li>
            <li>
                <Link to='/statistics'>Statistics</Link>
            </li>
            <li>
                <Link to='/dashboard'>Dashboard</Link>
            </li>
            <li>
                <Link to='/profile'>Profile</Link>
            </li>
        </>
  return (
    <div className= {`navbar ${isHome ? "bg-[#9538E2] text-white mt-7 rounded-t-4xl" : "bg-white text-black mt-7"}`}>
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to="/" className="text-xl font-bold ml-5">Gadget Heaven</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
            {links}
        </ul>
      </div>
<div className="flex gap-4 navbar-end mr-5 ">
      <div className="relative inline-block">
        <Link to="/dashboard">
          <FaShoppingCart className="text-2xl text-gray-800" />
        </Link>
      </div>

      <div className="relative inline-block">
        <Link to="/dashboard">
          <FaHeart className="text-2xl text-gray-800" />
        </Link>
      </div>

    </div>
    </div>
  );
};

export default NavBar;
