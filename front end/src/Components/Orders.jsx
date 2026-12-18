import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Spinner } from "@heroui/react";
import { AuthContext } from "../Context/login";

const API = "https://ecommerce.routemisr.com/api/v1";

export default function Orders() {
  const { token } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Get User Orders
  function getOrders(userId) {
    axios
      .get(`${API}/orders/user/${userId}`)
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data.data;
        setOrders(list);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  // Get My Id
  function getMyId() {
    axios
      .get(`${API}/auth/verifyToken`, { headers: { token } })
      .then((res) => getOrders(res.data.decoded.id))
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }

  useEffect(() => {
    getMyId();
  }, [token]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <p className="py-20 text-center text-red-600">Couldn’t load your orders.</p>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">No orders yet</h1>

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
      <h1 className="text-xl font-bold sm:text-2xl">My orders ({orders.length})</h1>

      <div className="mt-6 flex flex-col gap-4">
        {orders.map((order) => (
          <div key={order._id} className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-gray-500">
                #{order._id.slice(-6)} · {order.createdAt.slice(0, 10)}
              </p>

              <p className="font-bold text-[#0F2D28]">
                {order.totalOrderPrice} EGP
              </p>
            </div>

            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-gray-100 px-3 py-1">
                {order.paymentMethodType}
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1">
                {order.isPaid ? "Paid" : "Not paid"}
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1">
                {order.isDelivered ? "Delivered" : "On the way"}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              {order.cartItems.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <img
                    src={item.product?.imageCover}
                    alt={item.product?.title}
                    className="h-14 w-14 min-w-14 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {item.product?.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.count} × {item.price} EGP
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-gray-500">
              {order.shippingAddress?.details}, {order.shippingAddress?.city} ·{" "}
              {order.shippingAddress?.phone}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}