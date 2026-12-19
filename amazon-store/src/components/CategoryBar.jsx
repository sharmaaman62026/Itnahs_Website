function CategoryBar({ categories, category, setCategory }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6 bg-white p-4 rounded-lg shadow-sm">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`px-5 py-2 rounded-full font-medium transition ${
            category === item
              ? "bg-slate-900 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-orange-100"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default CategoryBar;
