import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button, Spinner } from "@heroui/react";
import { AuthContext } from "../Context/login";

const CART_URL = "https://ecommerce.routemisr.com/api/v2/cart";
const ORDERS_URL = "https://ecommerce.routemisr.com/api/v2/orders";
const SESSION_URL =
  "https://ecommerce.routemisr.com/api/v1/orders/checkout-session";
const ADDRESSES_URL = "https://ecommerce.routemisr.com/api/v1/addresses";

export default function Checkout() {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [cartId, setCartId] = useState(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // Saved addresses
  const [addresses, setAddresses] = useState([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [selectedId, setSelectedId] = useState("new"); // address _id أو "new"

  // New address form
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [saveAddress, setSaveAddress] = useState(false);

  // الـ API بتاع العناوين مفيهوش postalCode فهو بيتكتب دايماً هنا
  const [postalCode, setPostalCode] = useState("");
  const [payment, setPayment] = useState("cash");

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // Get Cart (عشان نجيب الـ cartId)
  function getCart() {
    axios
      .get(CART_URL, { headers: { token } })
      .then((res) => {
        setCartId(res.data.cartId || res.data.data._id);
        setTotal(res.data.data.totalCartPrice);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }

  // Get All Addresses
  function getAddresses() {
    axios
      .get(ADDRESSES_URL, { headers: { token } })
      .then((res) => {
        const list = res.data.data;
        setAddresses(list);
        // أول عنوان يتختار تلقائي لو فيه عناوين
        if (list.length > 0) setSelectedId(list[0]._id);
      })
      .catch((err) => console.log(err))
      .finally(() => setAddressesLoading(false));
  }

  useEffect(() => {
    getCart();
    getAddresses();
  }, [token]);

  const isNew = selectedId === "new";

  // Shipping Address
  function getShippingAddress() {
    if (isNew) return { details, phone, city, postalCode };

    const address = addresses.find((a) => a._id === selectedId);
    return {
      details: address.details,
      phone: address.phone,
      city: address.city,
      postalCode,
    };
  }

  // Save New Address (في عناويني)
  async function saveNewAddress() {
    await axios
      .post(ADDRESSES_URL, { name, details, phone, city }, { headers: { token } })
      .catch((err) => console.log(err));
  }

  // Error Message
  function showError(err) {
    setFormError(
      err.response?.data?.message ||
        err.response?.data?.errors?.msg ||
        "Something went wrong."
    );
  }

  // Cash Order
  function createCashOrder() {
    axios
      .post(
        `${ORDERS_URL}/${cartId}`,
        { shippingAddress: getShippingAddress() },
        { headers: { token } }
      )
      .then(() => navigate("/orders"))
      .catch((err) => showError(err))
      .finally(() => setSaving(false));
  }

  // Online Payment
  function createOnlineOrder() {
    axios
      .post(
        `${SESSION_URL}/${cartId}`,
        { shippingAddress: getShippingAddress() },
        {
          headers: { token },
          params: { url: window.location.origin },
        }
      )
      .then((res) => {
        window.location.href = res.data.session.url;
      })
      .catch((err) => {
        showError(err);
        setSaving(false);
      });
  }

  // Submit
  async function placeOrder(e) {
    e.preventDefault();

    const missingFields = isNew
      ? !details || !phone || !city || !postalCode
      : !postalCode;

    if (missingFields) {
      setFormError("Please fill all the fields.");
      return;
    }

    if (isNew && saveAddress && !name) {
      setFormError("Please enter a name for the address.");
      return;
    }

    setSaving(true);
    setFormError("");

    if (isNew && saveAddress) {
      await saveNewAddress();
    }

    if (payment === "cash") {
      createCashOrder();
    } else {
      createOnlineOrder();
    }
  }

  const inputClass = "rounded-lg border p-2";

  const cardClass = (active) =>
    `flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${
      active ? "border-[#0F2D28] bg-[#F2B134]/10" : "border-[#0F2D28]/20"
    }`;

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!cartId) {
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
    <div className="mx-auto max-w-xl min-w-0">
      <h1 className="text-xl font-bold sm:text-2xl">Checkout</h1>

      <form
        onSubmit={placeOrder}
        className="mt-6 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="font-semibold">Shipping address</h2>

        {addressesLoading && (
          <div className="flex justify-center py-4 text-[#0F2D28]">
            <Spinner size="md" color="current" />
          </div>
        )}

        {/* Saved Addresses */}
        {addresses.map((address) => (
          <label key={address._id} className={cardClass(selectedId === address._id)}>
            <input
              type="radio"
              name="address"
              className="mt-1"
              checked={selectedId === address._id}
              onChange={() => setSelectedId(address._id)}
            />

            <div className="min-w-0">
              <p className="font-semibold">{address.name}</p>
              <p className="break-words text-sm text-gray-500">
                {address.details}
              </p>
              <p className="text-sm text-gray-500">
                {address.city} | {address.phone}
              </p>
            </div>
          </label>
        ))}

        {/* Add New Address */}
        <label className={cardClass(isNew)}>
          <input
            type="radio"
            name="address"
            className="mt-1"
            checked={isNew}
            onChange={() => setSelectedId("new")}
          />
          <span className="font-semibold">Use a new address</span>
        </label>

        {isNew && (
          <>
            <input
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Address details"
              className={inputClass}
            />

            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone"
              className={inputClass}
            />

            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
              className={inputClass}
            />

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={saveAddress}
                onChange={(e) => setSaveAddress(e.target.checked)}
              />
              Save this address for next time
            </label>

            {saveAddress && (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name (e.g. Home)"
                className={inputClass}
              />
            )}
          </>
        )}

        <input
          value={postalCode}
          onChange={(e) => setPostalCode(e.target.value)}
          placeholder="Postal code"
          className={inputClass}
        />

        <h2 className="mt-2 font-semibold">Payment method</h2>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={payment === "cash"}
            onChange={() => setPayment("cash")}
          />
          Cash on delivery
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={payment === "online"}
            onChange={() => setPayment("online")}
          />
          Pay online
        </label>

        <div className="mt-2 flex justify-between border-t pt-3 font-bold">
          <span>Total</span>
          <span>{total} EGP</span>
        </div>

        {formError && <p className="text-sm text-red-600">{formError}</p>}

        <Button
          type="submit"
          color="primary"
          isLoading={saving}
          isDisabled={saving}
        >
          {payment === "cash" ? "Place order" : "Continue to payment"}
        </Button>
      </form>
    </div>
  );
}