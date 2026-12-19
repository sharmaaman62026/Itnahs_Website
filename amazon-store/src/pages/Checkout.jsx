
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";

function Checkout() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const [address, setAddress] = useState({
    name: "",
    street: "",
    city: "",
    pincode: "",
  });

  const [payment, setPayment] = useState("Cash on Delivery");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) return;

    dispatch(clearCart());
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h1 className="text-2xl font-bold text-green-600">
            Demo Order Placed!
          </h1>
          <p className="mt-3 text-gray-600">
            Your demo checkout was completed successfully.
          </p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return <h2 className="p-8 text-xl">Your cart is empty!</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Shipping Address */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow"
        >
          <h2 className="text-xl font-bold mb-4">
            Shipping Address
          </h2>

          <input
            name="name"
            placeholder="Full Name"
            value={address.name}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded mb-3"
          />

          <input
            name="street"
            placeholder="Street Address"
            value={address.street}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded mb-3"
          />

          <input
            name="city"
            placeholder="City"
            value={address.city}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded mb-3"
          />

          <input
            name="pincode"
            placeholder="PIN Code"
            value={address.pincode}
            onChange={handleChange}
            required
            pattern="[0-9]{6}"
            title="Enter a valid 6-digit PIN code"
            className="w-full border p-3 rounded mb-5"
          />

          <h2 className="text-xl font-bold mb-3">
            Demo Payment Method
          </h2>

          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="w-full border p-3 rounded mb-5"
          >
            <option>Cash on Delivery</option>
            <option>Demo UPI</option>
            <option>Demo Card Payment</option>
          </select>

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 p-3 rounded-lg font-bold"
          >
            Place Demo Order
          </button>
        </form>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Order Summary
          </h2>

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b py-3"
            >
              <span>
                {item.title} × {item.quantity}
              </span>

              <span>
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          <div className="flex justify-between mt-5 text-xl font-bold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <p className="text-sm text-gray-500 mt-4">
            This is a demonstration checkout. No real payment is processed.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
