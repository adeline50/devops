function CartPopup({ cartItems, onClose, onCheckout }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50">
      <div className="bg-white w-80 h-full p-5 flex flex-col">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold">🛒 Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            ✖
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-gray-600">Your cart is empty.</p>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className="flex justify-between items-center mb-3">
                <span>{item.name}</span>
                <span>${item.price}</span>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <button
            onClick={onCheckout} // <-- call prop to open Checkout modal
            className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            Checkout
          </button>
        )}
      </div>
    </div>
  );
}

export default CartPopup;
