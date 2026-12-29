import React from "react";
import { useFetchProductsQuery } from "../../redux/features/products/productsApi";
import ProductCards from "../../components/ProductCards";

function PreOwnedSection() {
  const { data: products = [], isLoading, isError } = useFetchProductsQuery();

  const previewProducts = products
    .filter((p) => p.category === "pre-owned")
    .slice(0, 4); // show only first 4

  if (isLoading) {
    return (
      <div className="text-center py-8 px-4 bg-white/70 rounded-xl border border-blue-100 text-gray-600 max-w-md mx-auto">
        Loading pre-owned products...
      </div>
    );
  }
  if (isError) {
    return (
      <div className="text-center py-8 px-4 bg-white/70 rounded-xl border border-blue-100 text-gray-600 max-w-md mx-auto">
        Unable to load pre-owned deals right now. Please try again later.
      </div>
    );
  }

  return (
    <ProductCards products={previewProducts} categories={["pre-owned"]} />
  );
}

export default PreOwnedSection;
