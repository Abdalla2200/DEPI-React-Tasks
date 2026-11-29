import { CartProvider, useCart } from "react-use-cart";

function CartPage() {
  const {
    items,
    updateItemQuantity,
    removeItem,
    cartTotal,
    totalItems,
    totalUniqueItems,
    emptyCart,
    isEmpty,
  } = useCart();
  return <div>{/* map on items array */}</div>;
}
export default function Cart() {
  return (
    <CartProvider>
      {/* Navbar */}
      <CartPage />
    </CartProvider>
  );
}
