import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Button, Spinner } from "@heroui/react";
import { AuthContext } from "../Context/login";

const CART_URL = "https://ecommerce.routemisr.com/api/v2/cart";

// أيقونة السلة (برا الكومبوننت)
function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M3 6h18" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

export default function Cart() {
  const { token } = useContext(AuthContext);

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [clearing, setClearing] = useState(false);

  // Get Cart
  function getCart() {
    axios
      .get(CART_URL, { headers: { token } })
      .then((res) => setCart(res.data))
      .catch((err) => {
        if (err.response?.status === 404) {
          setCart(null);
        } else {
          setError(true);
        }
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    getCart();
  }, [token]);

  // Update Count
  function updateCount(productId, count) {
    axios
      .put(`${CART_URL}/${productId}`, { count }, { headers: { token } })
      .then((res) => setCart(res.data))
      .catch((err) => console.log(err));
  }

  // Remove Item
  function removeItem(productId) {
    axios
      .delete(`${CART_URL}/${productId}`, { headers: { token } })
      .then((res) => setCart(res.data))
      .catch((err) => console.log(err));
  }

  // Clear Cart
  function clearCart() {
    setClearing(true);

    axios
      .delete(CART_URL, { headers: { token } })
      .then(() => setCart(null)) // الكارت اتمسح، فبتظهر رسالة "Your cart is empty"
      .catch((err) => console.log(err))
      .finally(() => setClearing(false));
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <p className="py-20 text-center text-red-600">
        Couldn’t load your cart.
      </p>
    );
  }

  const products = cart?.data?.products ?? [];

  if (products.length === 0) {
    return (
      <div className="px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>

        <Link
          to="/products"
          className="mt-4 inline-flex rounded-xl bg-[#0F2D28] px-5 py-3 text-white"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold sm:text-2xl">
          Cart ({cart.numOfCartItems})
        </h1>

        <Button
          size="sm"
          color="danger"
          variant="flat"
          isLoading={clearing}
          isDisabled={clearing}
          onPress={clearCart}
        >
          {!clearing && <TrashIcon />}
          Clear Cart
        </Button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">

        {/* Products */}
        <div className="flex min-w-0 flex-col gap-4">
          {products.map((item) => (
            <div
              key={item._id}
              className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm sm:gap-4 sm:p-4"
            >
              <img
                src={item.product.imageCover}
                alt={item.product.title}
                className="h-20 w-20 min-w-20 rounded-xl object-cover sm:h-24 sm:w-24 sm:min-w-24"
              />

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                <div className="min-w-0">
                  <Link
                    to={`/products/${item.product._id}`}
                    className="block truncate font-semibold"
                  >
                    {item.product.title}
                  </Link>

                  <p className="truncate text-sm text-gray-500">
                    {item.product.category?.name}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <Button
                      isIconOnly
                      size="sm"
                      variant="bordered"
                      isDisabled={item.count <= 1}
                      onPress={() =>
                        updateCount(item.product._id, item.count - 1)
                      }
                    >
                      -
                    </Button>

                    <span>{item.count}</span>

                    <Button
                      isIconOnly
                      size="sm"
                      variant="bordered"
                      onPress={() =>
                        updateCount(item.product._id, item.count + 1)
                      }
                    >
                      +
                    </Button>
                  </div>

                  {/* Remove */}
                  <Button
                    size="sm"
                    color="danger"
                    variant="light"
                    onPress={() => removeItem(item.product._id)}
                  >
                    <TrashIcon />
                    Remove
                  </Button>
                </div>

                <p className="font-bold text-[#0F2D28]">
                  {item.price * item.count} EGP
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="h-fit min-w-0 rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="font-bold">Summary</h2>

          <div className="mt-4 flex justify-between">
            <span>Items</span>
            <span>{cart.numOfCartItems}</span>
          </div>

          <div className="mt-3 flex justify-between border-t pt-3 font-bold">
            <span>Total</span>
            <span>{cart.data.totalCartPrice} EGP</span>
          </div>

          {/* Checkout */}
          <Link
            to="/checkout"
            className="mt-4 block rounded-xl bg-[#0F2D28] px-5 py-3 text-center font-semibold text-white"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}