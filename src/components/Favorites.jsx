import React, { useContext, useEffect, useState } from "react";
import { MyContext } from "../Context";
import WishListCard from "./Wish-List-Card";

const Favorites = () => {
  const { state } = useContext(MyContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(state.wishlist || []);
  }, [state.wishlist]);

  return (
    <div className="container mx-auto px-4 lg:px-20 mt-16 mb-20">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-10 border-b pb-5">
        Wishlist
      </h2>

      {products && products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((w) => (
            <WishListCard key={w.id} product={w} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <i className="fa fa-heart text-gray-300 text-8xl mb-5"></i>
          <h2 className="text-2xl md:text-3xl font-semibold opacity-60">
            You don't have liked products
          </h2>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Explore products and add them to your wishlist ❤️
          </p>
        </div>
      )}
    </div>
  );
};

export default Favorites;
