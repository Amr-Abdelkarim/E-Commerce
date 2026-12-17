import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    await axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", { email: email.trim() })
      .then(() => navigate("/verify-code", { state: { email: email.trim() } }))
      .catch((err) => setError(err.response?.data?.message || "Something went wrong."))
      .finally(() => setLoading(false));
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#16231F]">Forgot password?</h2>
      <p className="mt-1.5 text-sm text-[#5B6B66]">
        Enter your email and we will send you a reset code.
      </p>

      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
        <input
          type="email"
          required
          aria-label="Email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#0F2D28]"
        />
        <button disabled={loading} className="rounded-lg bg-[#0F2D28] py-3 font-semibold text-white disabled:opacity-60">
          {loading ? "Sending..." : "Send code"}
        </button>
      </form>

      <Link to="/login" className="mt-6 block text-center text-sm font-semibold underline">
        Back to sign in
      </Link>
    </div>
  );
}
