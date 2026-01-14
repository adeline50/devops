function ProductCard({ product, setCartCount }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transform hover:-translate-y-2 transition">
      
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg mb-4 hover:scale-105 transition-transform"
      />

      <h2 className="text-lg font-bold text-gray-800">{product.name}</h2>
      <p className="text-gray-600 mt-1 mb-3">$ {product.price}</p>

      <button
        onClick={() => setCartCount((prev) => prev + 1)}
        className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold py-2 rounded-lg shadow hover:from-green-500 hover:to-green-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
