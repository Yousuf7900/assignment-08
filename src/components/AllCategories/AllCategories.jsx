
const AllCategories = ({ selectedCategory, setSelectedCategory }) => {
  const categories = [
    "All Products",
    "Laptops",
    "Phones",
    "Accessories",
    "Smart Watches",
    "MacBook",
    "iPhone"
  ];

  return (
    <div className="p-4 w-48 border rounded-2xl bg-white">
      <ul className="flex flex-col space-y-3">
        {
          categories.map((cat) => ( <li key={cat}> <button onClick={() => setSelectedCategory(cat)} className={`block w-full text-left bg-[#09080F0D] rounded-4xl px-4 py-2 font-medium transition
                ${selectedCategory === cat ? "bg-purple-600 text-white" : "text-gray-700 hover:bg-purple-600 hover:text-white"}`}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllCategories;
