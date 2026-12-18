import { createContext, useState } from "react";

export const WishlistContext = createContext(null);

export default function WishlistContextProvider({ children }) {
  const [wishlistCount, setWishlistCount] = useState(0);

  return (
    <WishlistContext.Provider value={{ wishlistCount, setWishlistCount }}>
      {children}
    </WishlistContext.Provider>
  );
}