import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

export default function ProductDetails() {
  const { productId } = useParams();

  const [productDetails, setProductDetails] = useState({});
  console.log(productDetails);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${productId}`)
      .then((response) => {
        setProductDetails(response.data);
      });
  }, [productId]);

  return (
    <div className="mx-auto flex w-full sm:w-[94%] flex-col gap-6 p-4 sm:p-6 md:flex-row items-center">
      <img
        src={productDetails.thumbnail}
        className="w-full rounded-lg object-cover md:w-1/2"
      />
      <div className=" flex-1">
        <Link to="/" className="underline text-lg text-end  mb-8 block">
          Back To Products
        </Link>
        <h1 className="text-2xl font-bold sm:text-3xl mb-7">
          {productDetails.title}
        </h1>
        <p className="text-gray-600 mb-4">{productDetails.description}</p>
        <p className="text-2xl font-semibold mb-3">${productDetails.price}</p>
        <p className="mb-3">
          <span className="font-medium mb-3">Category:</span>
          {productDetails.category}
        </p>
        <p className="mb-3">
          <span className="font-medium ">Brand:</span> {productDetails.brand}
        </p>
        <p className="mb-3">
          <span className="font-medium ">Rating:</span> {productDetails.rating}{" "}
          / 5
        </p>
        <p>
          <span className="font-medium">Stock:</span> {productDetails.stock}
        </p>
      </div>
    </div>
  );
}
