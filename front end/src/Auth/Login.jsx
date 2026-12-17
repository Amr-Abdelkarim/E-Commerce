import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import loginSchema from "../schemas/loginSchema";
import { AuthContext } from "../Context/login";

export default function Login() {
  const navigate = useNavigate();
  const { setToken } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });

  async function onSubmit(values) {
    setLoading(true);
    setApiError("");

    await axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signin", values)
      .then(({ data }) => {
        if (data.message === "success") {
          localStorage.setItem("userToken", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
          setToken(data.token);
          navigate("/home");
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

  const inputClass = (error) =>
    `w-full rounded-lg border bg-white px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-[#0F2D28] sm:text-sm ${
      error ? "border-red-500" : "border-gray-300"
    }`;

  return (
    <div>
      <h2 className="text-xl font-bold tracking-tight text-[#16231F] sm:text-2xl">
        Welcome back
      </h2>
      <p className="mt-1.5 text-sm text-[#5B6B66]">
        Sign in to continue shopping and see your orders.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5"
      >
        {apiError && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {apiError}
          </p>
        )}

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            className={inputClass(errors.password)}
            {...register("password")}
          />
          {errors.password && (
            <p className="mt-1 text-xs text-red-600">
              {errors.password.message}
            </p>
          )}
          <div className="mt-2 flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-[#0F2D28] underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#0F2D28] py-3 font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#5B6B66]">
        New to FreshCart?{" "}
        <Link to="/signup" className="font-semibold text-[#0F2D28] underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}