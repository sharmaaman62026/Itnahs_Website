import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  if (cartItems.length === 0) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2 className="text-xl text-gray-600">Your cart is empty!</h2>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row gap-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 object-contain"
                />

                <div className="flex-1">
                  <h2 className="text-xl font-semibold">{item.title}</h2>

                  <p className="text-lg font-bold mt-2">₹{item.price}</p>

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-red-600 mt-3"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-5 rounded-lg shadow h-fit">
            <h2 className="text-xl font-bold">Order Summary</h2>

            <p className="mt-4">
              Total Items:{" "}
              {cartItems.reduce((total, item) => total + item.quantity, 0)}
            </p>

            <p className="text-xl font-bold mt-4">Total: ₹{totalPrice}</p>

            <button
              onClick={() => navigate("/checkout")}
              className="bg-yellow-400 px-6 py-3 rounded-lg font-bold"
            >
              Proceed to Buy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
