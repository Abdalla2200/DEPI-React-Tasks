import axios from "axios";
import { createContext, useEffect, useState } from "react";

const apiData = createContext();

export default function Data({ children }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://dummyjson.com/products").then((result) => {
      setProducts(result.data.products);
    });
  }, []);

  return <apiData.Provider value={products}>{children}</apiData.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export { apiData };
