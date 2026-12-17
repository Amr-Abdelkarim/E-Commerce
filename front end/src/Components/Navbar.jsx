// src/components/Navbar.jsx
import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Avatar, Button } from "@heroui/react";
import { AuthContext } from "../Context/login";

const links = [
  { to: "/home", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/categories", label: "Categories" },
  { to: "/brands", label: "Brands" },
];

const privateLinks = [
  { to: "/wishlist", label: "Wishlist" },
  { to: "/cart", label: "Cart" },
  { to: "/orders", label: "My orders" },
];

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium ${
    isActive
      ? "bg-white/10 text-[#F2B134]"
      : "text-white/80 hover:bg-white/5 hover:text-white"
  }`;

export default function Navbar() {
  const navigate = useNavigate();
  const { userName, token, setToken } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const navLinks = token ? [...links, ...privateLinks] : links;
  const close = () => setOpen(false);

  function logout() {
    localStorage.removeItem("userToken");
    localStorage.removeItem("user");
    setToken(null);
    close();
    navigate("/login");
  }

  const authActions = token ? (
    <>
      <div className="flex min-w-0 items-center gap-2">
        <Avatar size="sm">
          <Avatar.Fallback className="bg-[#F2B134] font-bold text-[#0F2D28]">
            {userName?.charAt(0).toUpperCase()}
          </Avatar.Fallback>
        </Avatar>
        <span className="truncate text-sm text-white/80 lg:max-w-28">
          {userName}
        </span>
      </div>
      <Button
        size="sm"
        variant="outline"
        onPress={logout}
        className="border-white/20 text-white hover:bg-white/10"
      >
        Logout
      </Button>
    </>
  ) : (
    <>
      <Link
        to="/login"
        onClick={close}
        className="rounded-full px-4 py-2 text-center text-sm font-semibold hover:bg-white/10"
      >
        Sign in
      </Link>
      <Link
        to="/signup"
        onClick={close}
        className="rounded-full bg-[#F2B134] px-4 py-2 text-center text-sm font-semibold text-[#0F2D28]"
      >
        Sign up
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-[#0F2D28] text-white">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/home" onClick={close} className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2B134] font-extrabold text-[#0F2D28]">
            F
          </span>
          <span className="text-lg font-bold">FreshCart</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">{authActions}</div>

        <Button
          isIconOnly
          variant="ghost"
          aria-label="Toggle menu"
          aria-expanded={open}
          onPress={() => setOpen(!open)}
          className="text-xl text-white hover:bg-white/10 lg:hidden"
        >
          {open ? "✕" : "☰"}
        </Button>
      </nav>

      {open && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 px-4 py-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} onClick={close} className={linkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-3">
            {authActions}
          </div>
        </div>
      )}
    </header>
  );
}