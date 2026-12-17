import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import signupSchema from "../schemas/signupSchema";

const fields = [
  { name: "name", label: "Name", type: "text", full: true },
  { name: "email", label: "Email", type: "email", full: true },
  { name: "password", label: "Password", type: "password" },
  { name: "rePassword", label: "Confirm password", type: "password" },
  { name: "phone", label: "Phone", type: "tel", full: true },
];

export default function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
  });

  async function onSubmit(values) {
    setLoading(true);
    setApiError("");

    await axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signup", values)
      .then(({ data }) => {
        if (data.message === "success") {
          navigate("/login");
        }
      })
      .catch((error) => {
        setApiError(
          error.response?.data?.message || "Something went wrong. Try again."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <div>
      <h2 className="text-xl font-bold tracking-tight text-[#16231F] sm:text-2xl">
        Create your account
      </h2>
      <p className="mt-1.5 text-sm text-[#5B6B66]">
        Sign up to start shopping and track your orders.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5"
      >
        {apiError && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 sm:col-span-2">
            {apiError}
          </p>
        )}

        {fields.map(({ name, label, type, full }) => (
          <div key={name} className={`min-w-0 ${full ? "sm:col-span-2" : ""}`}>
            <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
              {label}
            </label>
            <input
              id={name}
              type={type}
              className={`w-full rounded-lg border bg-white px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-[#0F2D28] sm:text-sm ${
                errors[name] ? "border-red-500" : "border-gray-300"
              }`}
              {...register(name)}
            />
            {errors[name] && (
              <p className="mt-1 text-xs text-red-600">
                {errors[name].message}
              </p>
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#0F2D28] py-3 font-semibold text-white disabled:opacity-60 sm:col-span-2"
        >
          {loading ? "Creating account..." : "Sign up"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#5B6B66]">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-[#0F2D28] underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}