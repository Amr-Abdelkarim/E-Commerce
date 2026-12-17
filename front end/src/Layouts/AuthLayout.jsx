import { Outlet } from "react-router-dom";

const perks = [
  { title: "Free delivery", text: "On every order over 500 EGP" },
  { title: "Easy returns", text: "14 days, no questions asked" },
  { title: "Secure checkout", text: "Your payment details stay private" },
];

export default function AuthLayout() {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] bg-[#F4F7F5] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-1">
      <aside className="relative flex flex-col justify-between gap-8 overflow-hidden bg-[#0F2D28] px-4 py-4 text-white sm:px-8 sm:py-6 lg:px-10 lg:py-10 xl:px-14 xl:py-14">
        <div className="flex items-center justify-center gap-3 sm:justify-start">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2B134] text-base font-extrabold text-[#0F2D28] sm:h-10 sm:w-10 sm:text-lg">
            F
          </span>
          <span className="text-lg font-bold tracking-tight sm:text-xl">
            FreshCart
          </span>
        </div>

        <div className="hidden lg:block">
          <h1 className="max-w-md text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
            Everything you need, at your door by tomorrow.
          </h1>
          <ul className="mt-8 flex max-w-md flex-col gap-4 xl:mt-10 xl:gap-5">
            {perks.map((perk) => (
              <li
                key={perk.title}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 xl:py-4"
              >
                <p className="font-semibold text-[#F2B134]">{perk.title}</p>
                <p className="mt-0.5 text-sm text-white/70">{perk.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="hidden text-sm text-white/50 lg:block">
          Shop electronics, fashion and home essentials in one place.
        </p>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full border-[20px] border-[#F2B134]/15 lg:-bottom-24 lg:-right-24 lg:top-auto lg:h-72 lg:w-72 lg:border-[40px]"
        />
      </aside>

      <main className="flex min-w-0 items-start justify-center px-4 py-6 sm:items-center sm:px-10 sm:py-10">
        <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(15,45,40,0.08)] ring-1 ring-[#0F2D28]/5 sm:rounded-3xl sm:p-8 xl:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}