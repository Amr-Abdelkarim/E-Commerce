import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Spinner } from "@heroui/react";
import { AuthContext } from "../Context/login";
import addressSchema from "../schemas/addressSchema";

const ADDRESSES_URL = "https://ecommerce.routemisr.com/api/v1/addresses";

const emptyForm = { name: "", details: "", phone: "", city: "" };

export default function Addresses() {
  const { token } = useContext(AuthContext);

  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [adding, setAdding] = useState(false);
  const [apiError, setApiError] = useState("");
  const [removingId, setRemovingId] = useState(null);
  const [selected, setSelected] = useState(null);
  const [viewingId, setViewingId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: emptyForm,
    mode: "onTouched",
  });

  // Get All Addresses
  function getAddresses() {
    axios
      .get(ADDRESSES_URL, { headers: { token } })
      .then((res) => setAddresses(res.data.data))
      .catch((err) => {
        console.log(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    getAddresses();
  }, [token]);

  // Get Specific Address
  function getAddress(addressId) {
    setViewingId(addressId);

    axios
      .get(`${ADDRESSES_URL}/${addressId}`, { headers: { token } })
      .then((res) => setSelected(res.data.data))
      .catch((err) => console.log(err))
      .finally(() => setViewingId(null));
  }

  // Add Address
  async function onSubmit(values) {
    setAdding(true);
    setApiError("");

    await axios
      .post(ADDRESSES_URL, values, { headers: { token } })
      .then((res) => {
        setAddresses(res.data.data);
        reset(emptyForm);
      })
      .catch((err) => {
        setApiError(
          err.response?.data?.message || "Something went wrong. Try again."
        );
      })
      .finally(() => setAdding(false));
  }

  // Remove Address
  function removeAddress(addressId) {
    setRemovingId(addressId);

    axios
      .delete(`${ADDRESSES_URL}/${addressId}`, { headers: { token } })
      .then((res) => {
        setAddresses(res.data.data);
        if (selected?._id === addressId) setSelected(null);
      })
      .catch((err) => console.log(err))
      .finally(() => setRemovingId(null));
  }

  const inputClass = (error) =>
    `w-full rounded-xl border bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0F2D28] ${
      error ? "border-red-500" : "border-[#0F2D28]/20"
    }`;

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-[#0F2D28]">
        <Spinner size="lg" color="current" />
      </div>
    );
  }

  if (error) {
    return (
      <p className="py-20 text-center text-red-600">
        Couldn’t load your addresses.
      </p>
    );
  }

  return (
    <div className="min-w-0">
      <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">
        My Addresses ({addresses.length})
      </h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Add Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex h-fit flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm"
        >
          <h2 className="font-bold">Add new address</h2>

          {apiError && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {apiError}
            </p>
          )}

          <div>
            <input
              placeholder="Name (e.g. Home)"
              className={inputClass(errors.name)}
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <input
              placeholder="Details"
              className={inputClass(errors.details)}
              {...register("details")}
            />
            {errors.details && (
              <p className="mt-1 text-xs text-red-600">
                {errors.details.message}
              </p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Phone"
              className={inputClass(errors.phone)}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <input
              placeholder="City"
              className={inputClass(errors.city)}
              {...register("city")}
            />
            {errors.city && (
              <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>
            )}
          </div>

          <Button
            type="submit"
            isDisabled={adding}
            className="bg-[#0F2D28] text-white"
          >
            {adding ? <Spinner size="sm" color="current" /> : "Add address"}
          </Button>
        </form>

        <div className="flex min-w-0 flex-col gap-4">
          {/* Address Details (Get specific address) */}
          {selected && (
            <div className="rounded-2xl border border-[#0F2D28]/20 bg-[#F2B134]/10 p-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-bold">Address details</h2>
                <Button
                  size="sm"
                  variant="light"
                  onPress={() => setSelected(null)}
                >
                  Close
                </Button>
              </div>

              <div className="mt-2 flex flex-col gap-1 text-sm">
                <p>
                  <span className="font-semibold">Name:</span> {selected.name}
                </p>
                <p className="break-words">
                  <span className="font-semibold">Details:</span>{" "}
                  {selected.details}
                </p>
                <p>
                  <span className="font-semibold">City:</span> {selected.city}
                </p>
                <p>
                  <span className="font-semibold">Phone:</span>{" "}
                  {selected.phone}
                </p>
              </div>
            </div>
          )}

          {/* Addresses List */}
          {addresses.length === 0 && (
            <p className="text-gray-500">You have no addresses yet.</p>
          )}

          {addresses.map((address) => (
            <div
              key={address._id}
              className="flex items-start justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm"
            >
              <div className="min-w-0">
                <h3 className="font-semibold">{address.name}</h3>
                <p className="break-words text-sm text-gray-500">
                  {address.details}
                </p>
                <p className="text-sm text-gray-500">
                  {address.city} | {address.phone}
                </p>
              </div>

              <div className="flex shrink-0 gap-1">
                <Button
                  size="sm"
                  variant="light"
                  isDisabled={viewingId === address._id}
                  onPress={() => getAddress(address._id)}
                >
                  {viewingId === address._id ? (
                    <Spinner size="sm" color="current" />
                  ) : (
                    "View"
                  )}
                </Button>

                <Button
                  size="sm"
                  color="danger"
                  variant="light"
                  isDisabled={removingId === address._id}
                  onPress={() => removeAddress(address._id)}
                >
                  {removingId === address._id ? (
                    <Spinner size="sm" color="current" />
                  ) : (
                    "Remove"
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}