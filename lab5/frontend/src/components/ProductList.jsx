import { useState, useEffect } from "react";
import Product from "./Product";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const resp = await fetch("https://dummyjson.com/products");
      if (!resp.ok) {
        throw new Error("products not able to fetch");
      }
      const data = await resp.json();
      console.log(data.products);
      setProducts(data.products);
    };
    fetchProducts();
  }, []);

  return (
    <section
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      style={{
        maxWidth: "80rem",
        margin: "0 auto",
        padding: "2rem 1rem",
      }}
    >
      <h1
        className="mb-6 text-2xl font-bold tracking-tight text-gray-900"
        style={{
          fontSize: "1.5rem",
          fontWeight: 700,
          marginBottom: "1.5rem",
        }}
      >
        Total {products.length} {products.length === 1 ? "product" : "products"}{" "}
        found
      </h1>

      <div
        className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: "0.75rem",
              padding: "1rem",
              boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Product {...item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;