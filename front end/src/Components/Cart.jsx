import { useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@heroui/react";
import { AuthContext } from "../Context/login";

function getCart(token) {
  return axios
    .get("https://ecommerce.routemisr.com/api/v2/cart", { headers: { token } })
    .catch((error) => {
      // لو اليوزر ملوش كارت لسه، الـ API ممكن يرجع 404
      if (error.response?.status === 404) return null;
      return { failed: true };
    });
}

export default function Cart() {
  const { token } = useContext(AuthContext);

  const { data, isLoading } = useQuery({
    queryKey: ["cart", token],
    queryFn: () => getCart(token),
    enabled: !!token,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20 text-[#0F2D28]">
        <Spinner size="lg" color="current" />
      </div>
    );
  }

  if (data?.failed) {
    return <p className="py-20 text-center text-red-600">Couldn’t load your cart.</p>;
  }

  const cart = data?.data?.data;
  const products = cart?.products ?? [];

  if (products.length === 0) {
    return (
      <div className="px-4 py-16 text-center sm:py-20">
        <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">Your cart is empty</h1>
        <Link
          to="/products"
          className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[#0F2D28] px-5 text-sm font-semibold text-white"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">
        Cart ({data.data.numOfCartItems})
      </h1>

      <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          {products.map((item) => (
            <div
              key={item._id}
              className="flex min-w-0 gap-3 rounded-2xl bg-white p-3 ring-1 ring-[#0F2D28]/10 sm:gap-4 sm:p-4"
            >
              <img
                src={item.product.imageCover}
                alt={item.product.title}
                loading="lazy"
                className="h-20 w-20 min-w-20 rounded-xl object-cover sm:h-28 sm:w-28 sm:min-w-28"
              />

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                <div className="min-w-0">
                  <Link
                    to={`/products/${item.product._id}`}
                    className="block truncate text-sm font-semibold text-[#16231F] sm:text-base"
                  >
                    {item.product.title}
                  </Link>
                  <p className="truncate text-xs text-[#5B6B66]">
                    {item.product.category?.name}
                    {item.product.brand?.name && ` | ${item.product.brand.name}`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
                  <span className="text-[#5B6B66]">Qty: {item.count}</span>
                  <span className="whitespace-nowrap font-bold text-[#0F2D28]">
                    {item.price * item.count} EGP
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="min-w-0 rounded-2xl bg-white p-4 ring-1 ring-[#0F2D28]/10 lg:sticky lg:top-4">
          <h2 className="font-semibold text-[#16231F]">Summary</h2>
          <div className="mt-4 flex items-center justify-between gap-3 text-sm text-[#5B6B66]">
            <span>Items</span>
            <span>{data.data.numOfCartItems}</span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#0F2D28]/10 pt-3 font-bold text-[#0F2D28]">
            <span>Total</span>
            <span className="whitespace-nowrap">{cart.totalCartPrice} EGP</span>
          </div>
        </div>
      </div>
    </div>
  );
}