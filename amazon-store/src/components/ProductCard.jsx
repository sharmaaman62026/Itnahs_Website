import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isInCart = cartItems.some(
  (item) => String(item.id) === String(product.id)
);

const isInWishlist = wishlistItems.some(
  (item) => String(item.id) === String(product.id)
);

  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition">

      <div
        onClick={() => navigate(`/product/${product.id}`)}
        className="cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-contain"
        />

        <h2 className="text-lg font-semibold mt-3">
          {product.title}
        </h2>

        <p className="text-gray-600 mt-1">
          Rating: ⭐ {product.rating}
        </p>

        <p className="text-xl font-bold mt-2">
          ₹{product.price}
        </p>
      </div>

      {!isInCart && (
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-yellow-400 hover:bg-yellow-500 w-full py-2 rounded-full mt-4"
        >
          Add to Cart
        </button>
      )}

      {!isInWishlist && (
        <button
          onClick={() => dispatch(addToWishlist(product))}
          className="bg-pink-100 text-pink-700 w-full py-2 rounded-full mt-2"
        >
          ♥ Add to Wishlist
        </button>
      )}

    </div>
  );
}

export default ProductCard;