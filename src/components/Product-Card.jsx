import React, { useContext, useEffect, useState } from "react";
import { MyContext } from "../Context";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const stars = [1, 2, 3, 4, 5];
  const { state, dispatch } = useContext(MyContext);
  const [isLiked, setIsLiked] = useState(false);
  const [isInCart, setIsInCart] = useState(false);
  const navigate = useNavigate();

  const handleFavorite = () => {
    setIsLiked(!isLiked);
    dispatch({
      type: isLiked ? "REMOVE_WISHLIST" : "SET_WISHLIST",
      payload: isLiked ? product.id : product,
    });
  };

  const handleCart = () => {
    if (isInCart) {
      navigate("/cart");
    } else {
      dispatch({ type: "ADD_TO_CART", payload: product });
      setIsInCart(true);
    }
  };

  useEffect(() => {
    const inWishlist = state.wishlist?.some((p) => p.id === product.id);
    const inCart = state.cart?.some((p) => p.id === product.id);
    setIsLiked(!!inWishlist);
    setIsInCart(!!inCart);
  }, [state.wishlist, state.cart, product.id]);

  return (
    <div className="w-full relative pb-8 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
      <img
        className="p-8 rounded-t-lg h-[300px] w-full object-contain"
        src={product.image}
        alt={product.title}
      />

      <div className="px-5 pb-5">
        <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white line-clamp-2">
          {product.title}
        </h5>

        <div className="flex items-center mt-2.5 mb-5">
          <div className="flex items-center space-x-1">
            {stars.map((star) => (
              <i
                key={star}
                className={`fa fa-star ${
                  Math.round(product.rating.rate) >= star
                    ? "text-yellow-300"
                    : "text-gray-300"
                }`}
              ></i>
            ))}
          </div>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded ms-3">
            {product.rating.rate}
          </span>
        </div>

        <div className="flex items-center justify-between absolute px-5 pb-5 bottom-0 start-0 end-0">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            ${product.price}
          </span>

          <div className="flex gap-2 items-center">
            <button
              onClick={handleFavorite}
              className="font-medium rounded-lg px-2 transition-all py-1.5 text-center text-2xl"
            >
              <i
                className={`fa ${
                  isLiked ? "text-red-500 fa-heart" : "fa-regular fa-heart"
                }`}
              ></i>
            </button>

            <button
              onClick={handleCart}
              className={`${
                isInCart ? "bg-slate-800" : "bg-black"
              } text-white font-medium rounded-lg px-5 py-2.5 text-center`}
            >
              {isInCart ? "Go To Cart" : <i className="fa fa-shopping-cart"></i>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
