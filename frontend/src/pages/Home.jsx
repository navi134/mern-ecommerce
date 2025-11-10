import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="border p-4 rounded-lg shadow hover:shadow-lg transition"
        >
          <img
            src={p.image}
            alt={p.name}
            className="w-full h-48 object-cover rounded"
          />
          <h2 className="text-lg font-semibold mt-2">{p.name}</h2>
          <p className="text-gray-600">₹{p.price}</p>
          <Link
            to={`/product/${p.id}`}
            className="block bg-blue-600 text-white mt-2 text-center py-2 rounded"
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
