import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ResetPassword() {
  const navigate = useNavigate();
  const email = useLocation().state?.email;
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!email) return <Navigate to="/forgot-password" replace />;

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    await axios
      .put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword", {
        email,
        newPassword,
      })
      .then(() => navigate("/login", { replace: true }))
      .catch((err) =>
        setError(err.response?.data?.message || "Something went wrong.")
      )
      .finally(() => setLoading(false));
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-[#16231F] sm:text-2xl">
        New password
      </h2>
      <p className="mt-1.5 break-all text-sm text-[#5B6B66]">For {email}</p>

      <form
        onSubmit={onSubmit}
        className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5"
      >
        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}
        <input
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          aria-label="New password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-[#0F2D28] sm:text-sm"
        />
        <button
          disabled={loading}
          className="w-full rounded-lg bg-[#0F2D28] py-3 font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Saving..." : "Save password"}
        </button>
      </form>
    </div>
  );
}