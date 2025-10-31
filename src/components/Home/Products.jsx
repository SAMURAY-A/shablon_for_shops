import React, { useContext, useEffect } from "react";
import useFetch from "../../hooks/useFetch";
import { MyContext } from "../../Context";
import ProductCard from "../Product-Card";

const Products = () => {
  const { data, error, loading } = useFetch("https://fakestoreapi.com/products");
  const { state, dispatch } = useContext(MyContext);

  useEffect(() => {
    if (!error && data) {
      dispatch({ type: "SET_PRODUCTS", payload: data });
    }
  }, [data, error, dispatch]);

  return (
    <div className="container mx-auto px-4 lg:px-20 mt-20">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-10">
        Products
      </h2>

      {/* LOADING */}
      {loading && (
        <div className="flex justify-center items-center h-40">
          <p className="text-gray-500 animate-pulse text-lg">Loading...</p>
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="flex justify-center items-center h-40">
          <p className="text-red-500 text-lg">Failed to load products 😕</p>
        </div>
      )}

      {/* PRODUCT GRID */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
          {state.products &&
            state.products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Products;
