
  import { ToastContainer, toast } from 'react-toastify';
const getStoredCartList = () => {
    const storedCartListStr = localStorage.getItem('cart-list');
    if(storedCartListStr){
        const sotredCartList = JSON.parse(storedCartListStr);
        return sotredCartList;
    }
    else{
        return [];
    }
}
const addToCartList = (id) => {
    const storedCartList = getStoredCartList();
    if(storedCartList.includes(id)){
        toast("Already have");
    }
    else{
        storedCartList.push(id);
        const storedCartListStr = JSON.stringify(storedCartList);
        localStorage.setItem('cart-list', storedCartListStr);
        toast("Item added to cart");
    }
}
const itemRemoveFromCartList = (id) => {
    const storedCartList = getStoredCartList();
    const updatedCartList = storedCartList.filter(itemId => itemId !== id);
    localStorage.setItem('cart-list', JSON.stringify(updatedCartList));
    toast("Item removed from cart");
}
const itemRemoveFromWishList = (id) => {
    const storedWishList = getStoredWishList();
    const updatedWishList = storedWishList.filter(itemId => itemId !== id);
    localStorage.setItem('wish-list', JSON.stringify(updatedWishList));
    toast("Item removed from wishlist");
}
const addToCartFromWish = (id) => {
    const storedCartList = getStoredCartList();
    if(!storedCartList.includes(id)){
        storedCartList.push(id);
        localStorage.setItem('cart-list', JSON.stringify(storedCartList));
        toast("Item added to cart");
    }

}
const getStoredWishList = () => {
    const storedWishListStr = localStorage.getItem('wish-list');
    if(storedWishListStr){
        const storedWishList = JSON.parse(storedWishListStr);
        return storedWishList;
    }
    else{
        return [];
    }
}
const addToWishList = (id) => {
    const storedWishList = getStoredWishList();
    if(storedWishList.includes(id)){
        toast("Item already in wishlist");
    }
    else{
        storedWishList.push(id);
        const storedWishListStr = JSON.stringify(storedWishList);
        localStorage.setItem('wish-list', storedWishListStr);
        toast("Item added to wishlist");
    }
}
export {addToCartList, getStoredCartList,itemRemoveFromCartList, addToWishList, getStoredWishList, itemRemoveFromWishList, addToCartFromWish};