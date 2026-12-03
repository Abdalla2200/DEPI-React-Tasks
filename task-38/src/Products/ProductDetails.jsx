import { useParams } from "react-router";
import SubHeader from "../components/SubHeader";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useContext } from "react";
import { apiData } from "../Data/Data";

export default function ProductDetails() {
  const { productId } = useParams();

  const products = useContext(apiData);

  const index = productId - 1;
  const selectedProduct = products[index];

  return (
    <div>
      <SubHeader />
      <Header />
      <div className="single-property section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="main-image">
                <img src={selectedProduct.images[0]} alt="" />
              </div>
              <div className="main-content">
                <span className="category">{selectedProduct.category}</span>
                <h4>{selectedProduct.title}</h4>
                <p>{selectedProduct.description}</p>
              </div>
              <div className="accordion" id="accordionExample">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingOne">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      Review From {selectedProduct.reviews[0].reviewerName}
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse show"
                    aria-labelledby="headingOne"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      <p>{selectedProduct.reviews[0].comment}</p>
                      <p>Rating: {selectedProduct.reviews[0].rating} / 5</p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingTwo">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                      aria-expanded="false"
                      aria-controls="collapseTwo"
                    >
                      Review From {selectedProduct.reviews[1].reviewerName}
                    </button>
                  </h2>
                  <div
                    id="collapseTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingTwo"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      <p>{selectedProduct.reviews[1].comment}</p>
                      <p>Rating: {selectedProduct.reviews[1].rating} / 5</p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingThree">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                      aria-controls="collapseThree"
                    >
                      Review From {selectedProduct.reviews[2].reviewerName}
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingThree"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      <p>{selectedProduct.reviews[2].comment}</p>
                      <p>Rating: {selectedProduct.reviews[2].rating} / 5</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="info-table">
                <ul>
                  <li>
                    <h4>
                      Rating
                      <br />
                      <span>{selectedProduct.rating} / 5</span>
                    </h4>
                  </li>
                  <li>
                    <h4>
                      Price
                      <br />
                      <span>${selectedProduct.price}</span>
                    </h4>
                  </li>
                  <li>
                    <h4>
                      Discount Percentage
                      <br />
                      <span>{selectedProduct.discountPercentage}%</span>
                    </h4>
                  </li>

                  <li>
                    <h4>
                      Stock
                      <br />
                      <span>{selectedProduct.stock}</span>
                    </h4>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
