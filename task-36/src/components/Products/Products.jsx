import { useContext, useState } from "react";
import { Link } from "react-router";
import NavBar from "../NavBar";
import { apiData } from "../../Data/Data";
import { CartProvider, useCart } from "react-use-cart";

function Page() {
  const [search, setSearch] = useState("");

  const products = useContext(apiData);

  const { addItem } = useCart();

  return (
    <div className="w-full sm:w-[94%] mx-auto px-4 py-12">
      <h2 className="text-gray-900 text-4xl font-semibold mb-10">
        Our Products
      </h2>

      <input
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        className="w-full sm:w-150 block mx-auto px-5 py-3 rounded-xl border border-gray-400 outline-blue-400 mb-10 text-lg"
        placeholder="Search"
      />

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          return search.trim() == "" ? (
            <div
              className="overflow-hidden rounded-lg border border-gray-200 bg-gray-100"
              key={product.id}
            >
              <img
                className="h-48 w-full object-cover"
                src={product.images[0]}
              />
              <div className="p-4">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {product.title}
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">
                    ${product.price}
                  </span>
                  <Link
                    to={`/products/${product.id}`}
                    className=" text-gray-600 underline"
                  >
                    View Details
                  </Link>
                </div>
                <button
                  onClick={() => addItem(product)}
                  className="w-full mt-6 py-2 px-4 rounded-lg text-white bg-gray-800 hover:bg-gray-900 cursor-pointer font-semibold text-lg"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ) : product.title.toLowerCase().includes(search.toLowerCase()) ? (
            <div
              className="overflow-hidden rounded-lg border border-gray-200 bg-gray-100"
              key={product.id}
            >
              <img
                className="h-48 w-full object-cover"
                src={product.images[0]}
              />
              <div className="p-4">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {product.title}
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">
                    ${product.price}
                  </span>
                  <Link
                    to={`/products/${product.id}`}
                    className=" text-gray-600 underline"
                  >
                    View Details
                  </Link>
                </div>
                <button
                  onClick={() => addItem(product)}
                  className="w-full mt-6 py-2 px-4 rounded-lg text-white bg-gray-800 hover:bg-gray-900 cursor-pointer font-semibold text-lg"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ) : null;
        })}
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <CartProvider>
      <NavBar />
      <Page />
    </CartProvider>
  );
}
