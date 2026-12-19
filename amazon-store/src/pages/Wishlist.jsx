import { useSelector, useDispatch } from "react-redux";

import { removeFromWishlist } from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";
import { Navigate } from "react-router-dom";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  if (wishlistItems.length === 0) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <p className="text-xl text-gray-600">Your wishlist is empty!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-contain"
              />

              <h2 className="font-bold mt-3">{item.title}</h2>

              <p className="text-lg font-bold mt-2">₹{item.price}</p>

              <button
                onClick={() => dispatch(addToCart(item))}
                className="bg-yellow-400 w-full py-2 rounded-full mt-3"
              >
                Add to Cart
              </button>

              <button
                onClick={() => dispatch(removeFromWishlist(item.id))}
                className="bg-red-100 text-red-600 w-full py-2 rounded-full mt-2"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
