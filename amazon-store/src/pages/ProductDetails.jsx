
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import products from "../data/products";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {

  const { id } = useParams();
  const dispatch = useDispatch();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h1 className="text-2xl p-6">Product not found!</h1>;
  }

  return (
    <div className="bg-gray-100 min-h-screen p-8">

      <div className="bg-white rounded-lg shadow-md p-8 grid grid-cols-1 md:grid-cols-2 gap-8">

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-80 object-contain"
        />

        <div>

          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p className="mt-4 text-gray-600">
            Rating: ⭐ {product.rating}
          </p>

          <p className="text-2xl font-bold mt-5">
            ₹{product.price}
          </p>

          <p className="mt-4 text-gray-600">
            Category: {product.category}
          </p>

          <button
            onClick={() => dispatch(addToCart(product))}
            className="bg-yellow-400 hover:bg-yellow-500 px-8 py-3 rounded-full mt-6"
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;
