import { useLoaderData } from "react-router";
import { useState, useEffect } from "react";
import AllCategories from "../AllCategories/AllCategories";
import Product from "../Product/Product";

const AllProducts = () => {
  const products = useLoaderData();


  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    if (selectedCategory === "All Products") {
      setFilteredProducts(products);
    } else if (selectedCategory === "Phones") {
      setFilteredProducts(products.filter(p => p.category.toLowerCase().includes("smartphone")));
    } else if (selectedCategory === "Laptops") {
      setFilteredProducts(products.filter(p => p.category.toLowerCase().includes("laptop")));
    } else if (selectedCategory === "Accessories") {
      setFilteredProducts(products.filter(p => p.category.toLowerCase().includes("accessories")));
    } else if (selectedCategory === "Smart Watches") {
      setFilteredProducts(products.filter(p => p.category.toLowerCase().includes("wearable")));
    } else if (selectedCategory === "MacBook") {
      setFilteredProducts(products.filter(p => p.name.toLowerCase().includes("macbook")));
    } else if (selectedCategory === "iPhone") {
      setFilteredProducts(products.filter(p => p.name.toLowerCase().includes("iphone")));
    }
  }, [selectedCategory, products]);

  return (
    <div className="mt-[500px] flex flex-col items-center">
      <h2 className="font-bold text-4xl text-center pb-12">
        Explore Cutting-Edge Gadgets
      </h2>
      <div className="flex gap-6 justify-center w-full max-w-[1200px]">
        <div>
          <AllCategories 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory} 
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-24 w-full">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Product key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500 text-xl p-8 border rounded-xl">
              No products found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
