import { CartProvider, useCart } from "react-use-cart";

function ProductsPage() {
  const { addItem } = useCart();
  return <div></div>;
}

export default function Products() {
  return (
    <CartProvider>
      {/* Navbar */}
      <ProductsPage />
    </CartProvider>
  );
}
