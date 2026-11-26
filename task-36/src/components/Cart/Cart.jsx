import { CartProvider, useCart } from "react-use-cart";
import NavBar from "../NavBar";
import { Link } from "react-router";

function Page() {
  const {
    items,
    isEmpty,
    totalItems,
    cartTotal,
    updateItemQuantity,
    removeItem,
    emptyCart,
  } = useCart();

  if (isEmpty) {
    return (
      <p className="p-6 text-center text-2xl mt-20 text-gray-600">
        Your cart is empty. <br />
        <Link className="text-lg underline" to="/">
          back to products
        </Link>
      </p>
    );
  }

  return (
    <div className="mx-auto sm:w-[96%] md:w-[90%] p-4 sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className=" text-xl sm:text-2xl font-bold">
          Your Cart ({totalItems} items)
        </h1>

        <button
          onClick={emptyCart}
          className=" cursor-pointer rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
        >
          Delete cart
        </button>
      </div>
      <div>
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col  gap-4 rounded-lg border border-gray-300 p-4 sm:flex-row sm:items-center mb-4 bg-gray-100"
          >
            <img
              src={item.images}
              className="h-24 w-full rounded-md object-cover sm:w-24"
            />

            <div className="flex-1">
              <h2 className="font-semibold">{item.title}</h2>
              <p className="mt-1 text-gray-600">
                ${Math.round(item.price)} each
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                className="cursor-pointer rounded border px-3 py-1 hover:bg-gray-100"
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                className="cursor-pointer rounded border px-3 py-1 hover:bg-gray-100"
              >
                +
              </button>
              <button
                onClick={() => removeItem(item.id)}
                className="ml-2 cursor-pointer text-sm  hover:bg-red-700 bg-red-600 text-white py-1 px-2 rounded-md"
              >
                Delete
              </button>
            </div>
            <p className="font-semibold sm:w-24 sm:text-right">
              ${Math.round(item.price * item.quantity)}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-between border-t border-gray-500 pt-4 text-lg font-semibold">
        <p>Total</p>
        <p>${Math.round(cartTotal)}</p>
      </div>
    </div>
  );
}

export default function Cart() {
  return (
    <CartProvider>
      <NavBar />
      <Page />
    </CartProvider>
  );
}
