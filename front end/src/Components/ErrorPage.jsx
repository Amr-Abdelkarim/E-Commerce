// src/routs/ErrorPage.jsx
import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#0F2D28] px-4 py-10 text-center text-white">
      <div
        aria-hidden="true"
        className="absolute -left-20 -top-20 h-48 w-48 rounded-full border-[30px] border-[#F2B134]/15 sm:h-72 sm:w-72 sm:border-[40px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 h-56 w-56 rounded-full border-[30px] border-[#F2B134]/15 sm:h-80 sm:w-80 sm:border-[40px]"
      />

      <div className="relative flex items-center gap-2 text-[6rem] font-extrabold leading-none sm:gap-4 sm:text-[11rem]">
        <span>4</span>
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F2B134] text-[#0F2D28] sm:h-36 sm:w-36">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-10 w-10 sm:h-20 sm:w-20"
          >
            <path d="M3 4h2l2.5 11h11L21 7H6" />
            <circle cx="9" cy="19.5" r="1.5" />
            <circle cx="17" cy="19.5" r="1.5" />
          </svg>
        </span>
        <span>4</span>
      </div>

      <h1 className="relative mt-6 text-2xl font-bold sm:text-4xl">
        This aisle is empty
      </h1>
      <p className="relative mt-3 max-w-md text-sm text-white/70 sm:text-base">
        We couldn’t find the page you’re looking for.
      </p>

      <Link
        to="/home"
        className="relative mt-8 w-full max-w-xs rounded-full bg-[#F2B134] px-8 py-3 font-semibold text-[#0F2D28] hover:opacity-90 sm:w-auto"
      >
        Back to home
      </Link>
    </div>
  );
}