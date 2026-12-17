import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { InputOTP, REGEXP_ONLY_DIGITS } from "@heroui/react";
import axios from "axios";

const API = "https://ecommerce.routemisr.com/api/v1/auth";

export default function VerifyResetCode() {
  const navigate = useNavigate();
  const email = useLocation().state?.email;
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  if (!email) return <Navigate to="/forgot-password" replace />;

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setInfo("");

    await axios
      .post(`${API}/verifyResetCode`, { resetCode: code })
      .then(() => navigate("/reset-password", { state: { email } }))
      .catch((err) =>
        setError(err.response?.data?.message || "Something went wrong.")
      )
      .finally(() => setLoading(false));
  }

  async function resend() {
    setError("");
    setInfo("");
    setCode("");

    await axios
      .post(`${API}/forgotPasswords`, { email })
      .then(() => setInfo("A new code was sent."))
      .catch((err) =>
        setError(err.response?.data?.message || "Something went wrong.")
      );
  }

  return (
    <div className="text-center">
      <h2 className="text-xl font-bold text-[#16231F] sm:text-2xl">
        Verify account
      </h2>
      <p className="mt-1.5 text-sm text-[#5B6B66]">
        We sent a code to <span className="break-all">{email}</span>
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-6 flex flex-col items-center gap-4 sm:mt-8 sm:gap-5"
      >
        {error && (
          <p className="w-full rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}
        {info && <p className="text-sm text-green-700">{info}</p>}

        <div className="flex w-full justify-center">
          <InputOTP
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            value={code}
            onChange={setCode}
            variant="secondary"
            aria-label="Reset code"
            autoFocus
            className="w-full max-w-xs"
          >
            <InputOTP.Group className="flex w-full gap-1.5 sm:gap-2">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <InputOTP.Slot
                  key={index}
                  index={index}
                  className="h-11 w-full min-w-0 flex-1 text-base sm:h-12 sm:text-lg"
                />
              ))}
            </InputOTP.Group>
          </InputOTP>
        </div>

        <button
          disabled={loading || code.length < 4}
          className="w-full rounded-lg bg-[#0F2D28] py-3 font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Verifying..." : "Verify code"}
        </button>
      </form>

      <p className="mt-6 text-sm text-[#5B6B66]">
        Didn't receive a code?{" "}
        <button
          type="button"
          onClick={resend}
          className="font-semibold underline"
        >
          Resend
        </button>
      </p>
    </div>
  );
}