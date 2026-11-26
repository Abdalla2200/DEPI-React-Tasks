import { ShoppingCart } from "lucide-react";
import { Link } from "react-router";
import { useCart } from "react-use-cart";

export default function NavBar() {
  const { totalItems } = useCart();

  return (
    <nav className="flex items-center justify-between gap-4 py-4 px-6 sm:px-20 bg-gray-100 border border-b-gray-300">
      <Link to="/">
        <h2 className="font-semibold text-3xl">DEPI</h2>
      </Link>
      <div className="relative">
        <span className="rounded-full w-6 h-6 bg-gray-800 text-white absolute bottom-4 left-5 text-sm font-semibold flex items-center justify-center">
          {totalItems}
        </span>
        <Link to="/cart">
          <ShoppingCart />
        </Link>
      </div>
    </nav>
  );
}
