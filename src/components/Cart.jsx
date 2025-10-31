import React, { useContext } from "react";
import { MyContext } from "../Context";

const Cart = () => {
  const { state, dispatch } = useContext(MyContext);

  const handleRemoveFromCart = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };

  return (
    <div className="container mx-auto px-4 lg:px-20 mt-20 mb-20">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-10">
        Cart
      </h2>

      {state.cart && state.cart.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.cart.map((product) => (
            <div
              key={product.id}
              className="flex flex-col bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* IMAGE */}
              <div className="flex justify-center items-center bg-gray-50 p-4 h-64">
                <img
                  className="object-contain w-full h-full max-h-56"
                  src={product.image}
                  alt={product.title}
                />
              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-between p-5 flex-1">
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <p className="text-lg font-bold text-gray-900">
                    ${product.price}
                  </p>
                  <button
                    className="p-2 text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
                    onClick={() => handleRemoveFromCart(product.id)}
                    title="Remove from cart"
                  >
                    <i className="fa fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <i className="fa fa-shopping-cart text-gray-300 text-8xl mb-5"></i>
          <h3 className="text-2xl md:text-3xl font-semibold opacity-50">
            Basket is empty
          </h3>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Add some products to see them here.
          </p>
        </div>
      )}
    </div>
  );
};

export default Cart;
