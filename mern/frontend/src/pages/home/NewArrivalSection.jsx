import React from "react";
import { useFetchProductsQuery } from "../../redux/features/products/productsApi";
import ProductCards from "../../components/ProductCards";

function NewArrivalSection() {
  const { data: products = [], isLoading, isError } = useFetchProductsQuery();

  const newArrivalProducts = products
    .filter((p) =>
      ["fashion", "electronics", "digital", "others"].includes(p.category)
    )
    .slice(0, 4); // Preview only 4 items

  if (isLoading) {
    return (
      <div className="text-center py-8 px-4 bg-white/70 rounded-xl border border-blue-100 text-gray-600 max-w-md mx-auto">
        Loading new arrivals...
      </div>
    );
  }
  if (isError) {
    return (
      <div className="text-center py-8 px-4 bg-white/70 rounded-xl border border-blue-100 text-gray-600 max-w-md mx-auto">
        Unable to load new arrivals right now. Please try again later.
      </div>
    );
  }

  return (
    <ProductCards
      products={newArrivalProducts}
      categories={["fashion", "electronics", "digital", "others"]}
    />
  );
}

export default NewArrivalSection;
