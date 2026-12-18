import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Button, Spinner } from "@heroui/react";
import { AuthContext } from "../Context/login";
import { WishlistContext } from "../Context/wishlist";

const WISHLIST_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";

// Trash Icon (سلة المهملات)
function TrashIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

export default function Wishlist() {
  const { token } = useContext(AuthContext);
  const { setWishlistCount } = useContext(WishlistContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [removingId, setRemovingId] = useState(null);

  // Get Wishlist
  function getWishlist() {
    axios
      .get(WISHLIST_URL, { headers: { token } })
      .then((res) => {
        setProducts(res.data.data);
        setWishlistCount(res.data.count);
      })
      .catch((err) => {
        console.log(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    getWishlist();
  }, [token]);

  // Remove Item
  function removeItem(productId) {
    setRemovingId(productId);

    axios
      .delete(`${WISHLIST_URL}/${productId}`, { headers: { token } })
      .then((res) => {
        setProducts((prev) => prev.filter((item) => item._id !== productId));
        setWishlistCount(res.data.data.length); // الرقم الجديد
      })
      .catch((err) => console.log(err))
      .finally(() => setRemovingId(null));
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
        Couldn’t load your wishlist.
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <div className="px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Your wishlist is empty</h1>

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
      <h1 className="text-xl font-bold sm:text-2xl">
        Wishlist ({products.length})
      </h1>

      <div className="mt-6 flex min-w-0 flex-col gap-4">
        {products.map((item) => (
          <div
            key={item._id}
            className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm sm:gap-4 sm:p-4"
          >
            <img
              src={item.imageCover}
              alt={item.title}
              className="h-20 w-20 min-w-20 rounded-xl object-cover sm:h-24 sm:w-24 sm:min-w-24"
            />

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
              <div className="min-w-0">
                <Link
                  to={`/products/${item._id}`}
                  className="block truncate font-semibold"
                >
                  {item.title}
                </Link>

                <p className="truncate text-sm text-gray-500">
                  {item.category?.name}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-[#0F2D28]">{item.price} EGP</p>

                <Button
                  size="sm"
                  color="danger"
                  variant="light"
                  isLoading={removingId === item._id}
                  isDisabled={removingId === item._id}
                  onPress={() => removeItem(item._id)}
                >
                  {removingId !== item._id && <TrashIcon size={16} />}
                  Remove
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
