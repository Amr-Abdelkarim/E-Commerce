// src/Components/Footer.jsx
import { Link } from "react-router-dom";

const columns = [
  {
    title: "Shop",
    links: [
      { to: "/products", label: "Products" },
      { to: "/categories", label: "Categories" },
      { to: "/brands", label: "Brands" },
    ],
  },
  {
    title: "My account",
    links: [
      { to: "/cart", label: "Cart" },
      { to: "/wishlist", label: "Wishlist" },
      { to: "/orders", label: "My orders" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F2D28] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4">
        <div className="col-span-2">
          <Link to="/home" className="inline-flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2B134] font-extrabold text-[#0F2D28]">
              F
            </span>
            <span className="text-lg font-bold">FreshCart</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-white/70">
            Shop electronics, fashion and home essentials in one place.
          </p>
        </div>

        {columns.map(({ title, links }) => (
          <div key={title}>
            <h3 className="font-semibold text-[#F2B134]">{title}</h3>
            <ul className="mt-3 flex flex-col gap-2">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-white/70 hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} FreshCart. All rights reserved.
      </p>
    </footer>
  );
}