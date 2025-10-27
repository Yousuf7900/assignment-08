# Gadget Heaven

**Gadget Heaven** is an interactive React-based web application for exploring, managing, and purchasing the latest gadgets. Users can add items to their cart or wishlist, sort items by price, and complete purchases with a confirmation modal.

---

## 🌐 Live Website Link
[Click here to visit Gadget Heaven](https://cerulean-fox-8be69a.netlify.app/)

## 📄 Requirement Document Link
[Click here to view Requirement Document](https://drive.google.com/file/d/1bFkGRNTc-sKxiI27IhzP-tJbw-fQ7lVT/view?usp=drive_link)

---

## ⚛️ React Fundamental Concepts Used
1. **Components** - Functional components for Dashboard, Cart, WishList, and ProductDetails.
2. **Props** - Passing data from parent to child components.
3. **State (`useState`)** - Managing UI state such as cart/wishlist toggle and modal visibility.
4. **Effects (`useEffect`)** - Fetching data from `products.json` and syncing local storage.
5. **React Router (`useNavigate`, `useLoaderData`)** - Dynamic navigation and route-based data loading.
6. **Conditional Rendering** - Toggle between Cart and Wishlist views dynamically.
7. **Event Handling** - Button clicks for purchase, sort, and remove actions.
8. **React Icons** - For interactive icons like shopping cart and wishlist.

---

## 💾 Data Handling & Management
- **Local Storage**: Used to store cart and wishlist items for persistence across sessions.
- **JS Utility Functions**: Functions like `getStoredCartList`, `getStoredWishList`, `itemRemoveFromCartList`, `itemRemoveFromWishList`, and `addToCartFromWish` to manage data.
- No backend; all data interactions happen in the browser.

---

## ⭐ Features of Gadget Heaven
1. **Dynamic Cart & Wishlist**: Toggle between Cart and Wishlist with a single click.
2. **Add/Remove Items**: Add items from wishlist to cart and remove items from either list.
3. **Sort Items by Price**: Easily sort cart items from highest to lowest price.
4. **Purchase Confirmation Modal**: Displays total cost and success message upon purchase.
5. **Responsive Design**: Works on both desktop and mobile devices.

---

## 🛠️ Technologies Used
- React.js
- React Router
- Local Storage (Browser)
- Tailwind CSS
- React Icons
- react-toastify (optional notifications)
