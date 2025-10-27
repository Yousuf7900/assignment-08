import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './app.css';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import Root from './components/Root/Root';
import Home from './components/Home/Home';
import ErrorPage from './components/ErrorPage/ErrorPage';
import ProductDetails from './components/ProductDetails/ProductDetails';
import Dashboard from './components/Dashboard/Dashboard';
import Statistics from './components/Statistics/Statistics';
import Profile from './components/Profile/Profile';
import AllProducts from './components/AllProducts/AllProducts';
import { ToastContainer } from 'react-toastify';
  
const productsLoader = async () => {
  try {
    const res = await fetch('/products.json');
    if (!res.ok) throw new Error('Failed to fetch products');
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error(err);
    return [];
  }
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        loader: productsLoader,
        element: <Home />
      },
      {
        path: '/product/:productId',
        loader: productsLoader,
        element: <ProductDetails />
      },
      {
        path: '/dashboard',
        loader: productsLoader,
        element: <Dashboard />
      },
      {
        path: '/statistics',
        element: <Statistics />
      },
      {
        path: '/profile',
        element: <Profile></Profile>
      },
      {
        path: '/category/:category',
        loader: productsLoader,
        element: <AllProducts></AllProducts>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <ToastContainer
      position="top-center"
      autoClose={2000}
      hideProgressBar
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  </StrictMode>
);
