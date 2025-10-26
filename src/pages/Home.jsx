import React, { useMemo, useState } from "react";
import { products as allProducts } from "../data/Products";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sort, setSort] = useState("");

  const categories = useMemo(() => {
    const set = new Set(allProducts.map((p) => p.category));
    return Array.from(set);
  }, []);

  // Filter + search + sort pipeline
  const filtered = useMemo(() => {
    let res = allProducts.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    if (selectedCategory)
      res = res.filter((p) => p.category === selectedCategory);

    if (sort === "price-asc")
      res = res.slice().sort((a, b) => a.price - b.price);
    else if (sort === "price-desc")
      res = res.slice().sort((a, b) => b.price - a.price);
    else if (sort === "rating-desc")
      res = res.slice().sort((a, b) => b.rating - a.rating);
    else if (sort === "rating-asc")
      res = res.slice().sort((a, b) => a.rating - b.rating);

    return res;
  }, [search, selectedCategory, sort]);

  const handleAddToCart = (product) => {
    console.log(`Added to cart: ${product.name}`);
    // for production you'd update a cart context or call an API
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Products</h1>
      <Filters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
      />

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center text-gray-500">
            No products found.
          </div>
        ) : (
          filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={handleAddToCart}
            />
          ))
        )}
      </div>
    </div>
  );
}
