import { CartProvider /*useCart*/ } from "react-use-cart";
import SubHeader from "../components/SubHeader";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductsHeader from "./ProductsHeader";
import { useContext, useState } from "react";
import { apiData } from "../Data/Data";
import { Link } from "react-router";

function ProductsPage() {
  // const { addItem } = useCart();

  const products = useContext(apiData);

  const [filter, setFilter] = useState("all");

  const filterProducts = (e) => {
    setFilter(e.target.innerHTML);
  };
  return (
    <div className="section properties">
      <div className="container">
        <ul className="properties-filter">
          <li>
            <button onClick={filterProducts} data-filter="*">
              All
            </button>
          </li>
          <li>
            <button onClick={filterProducts} data-filter=".adv">
              Beauty
            </button>
          </li>
          <li>
            <button onClick={filterProducts} data-filter=".str">
              Furniture
            </button>
          </li>
          <li>
            <button onClick={filterProducts} data-filter=".rac">
              Groceries
            </button>
          </li>
          <li>
            <button onClick={filterProducts} data-filter=".rac">
              Fragrances
            </button>
          </li>
        </ul>

        <div className="row properties-box">
          {products.map((product) => {
            return filter.toLowerCase() == "all" ? (
              <div
                key={product.id}
                className="col-lg-4 col-md-6 align-self-center mb-30 properties-items col-md-6 adv"
              >
                <div className="item">
                  <a href="#">
                    <img src={product.images[0]} alt="" />
                  </a>
                  <span className="category">{product.category}</span>
                  <h6>${product.price}</h6>
                  <h4>
                    <a href="#">{product.title}</a>
                  </h4>
                  <div className="main-button">
                    <Link to={`/products/${product.id}`}>View Details</Link>
                  </div>
                </div>
              </div>
            ) : product.category.toLowerCase() == filter.toLowerCase() ? (
              <div
                key={product.id}
                className="col-lg-4 col-md-6 align-self-center mb-30 properties-items col-md-6 adv"
              >
                <div className="item">
                  <a href="#">
                    <img src={product.images[0]} alt="" />
                  </a>
                  <span className="category">{product.category}</span>
                  <h6>${product.price}</h6>
                  <h4>
                    <a href="#">{product.title}</a>
                  </h4>
                  <div className="main-button">
                    <Link to={`/products/${product.id}`}>View Details</Link>
                  </div>
                </div>
              </div>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <CartProvider>
      <SubHeader />
      <Header />
      <ProductsHeader />
      <ProductsPage />
      <Footer />
    </CartProvider>
  );
}
