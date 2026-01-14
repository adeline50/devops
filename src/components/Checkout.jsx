function Checkout({ cartItems, onClose }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg w-96 p-6 shadow-lg flex flex-col">
        <h2 className="text-2xl font-bold mb-4 text-center">Checkout</h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-600 text-center">Your cart is empty.</p>
        ) : (
          <div className="flex-1 overflow-y-auto mb-4">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-2 border-b"
              >
                <span>{item.name}</span>
                <span>${item.price}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-between font-bold text-lg mb-4">
          <span>Total:</span>
          <span>${total}</span>
        </div>

        <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700 transition mb-2">
          Pay Now
        </button>
        <button
          onClick={onClose}
          className="text-gray-600 hover:text-gray-800"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Checkout;
