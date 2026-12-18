import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Button, Spinner } from "@heroui/react";
import AddToCartButton from "./AddToCartButton";
import HeartIcon from "./HeartIcon";
import { AuthContext } from "../Context/login";
import { WishlistContext } from "../Context/wishlist";

const WISHLIST_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";
const PRODUCTS_URL = "https://ecommerce.routemisr.com/api/v1/products";
const LIMIT = 12;

function getProducts(page) {
  return axios.get(PRODUCTS_URL, { params: { page, limit: LIMIT } });
}

// Pagination
function Pagination({ page, pages, onChange }) {
  const numbers = Array.from({ length: pages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
    >
      <Button
        size="sm"
        variant="outline"
        isDisabled={page === 1}
        onPress={() => onChange(page - 1)}
        className="border-[#0F2D28]/20 text-[#0F2D28]"
      >
        Prev
      </Button>

      {numbers.map((number) => (
        <Button
          key={number}
          isIconOnly
          size="sm"
          variant={number === page ? "primary" : "outline"}
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          onPress={() => onChange(number)}
          className={
            number === page
              ? "bg-[#0F2D28] text-white"
              : "border-[#0F2D28]/20 text-[#0F2D28]"
          }
        >
          {number}
        </Button>
      ))}

      <Button
        size="sm"
        variant="outline"
        isDisabled={page === pages}
        onPress={() => onChange(page + 1)}
        className="border-[#0F2D28]/20 text-[#0F2D28]"
      >
        Next
      </Button>
    </nav>
  );
}

export default function Products() {
  const { token } = useContext(AuthContext);
  const { setWishlistCount } = useContext(WishlistContext);
  const [wishlistId, setWishlistId] = useState(null);
  const [wishlistIds, setWishlistIds] = useState([]); // المنتجات اللي في الويشليست
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, isPlaceholderData } = useQuery({
    queryKey: ["products", page],
    queryFn: () => getProducts(page),
    placeholderData: keepPreviousData, // الصفحة القديمة تفضل ظاهرة لحد ما الجديدة تيجي
  });

  // Get Wishlist ids (عشان القلوب تفضل حمرا بعد الـ refresh)
  function getWishlist() {
    axios
      .get(WISHLIST_URL, { headers: { token } })
      .then((res) => setWishlistIds(res.data.data.map((item) => item._id)))
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    if (token) getWishlist();
  }, [token]);

  // Change Page
  function changePage(newPage) {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Add To Wishlist
  function addToWishlist(productId) {
    setWishlistId(productId);

    axios
      .post(WISHLIST_URL, { productId }, { headers: { token } })
      .then((res) => {
        setWishlistCount(res.data.data.length);
        setWishlistIds(res.data.data); // array of ids
      })
      .catch((err) => console.log(err))
      .finally(() => setWishlistId(null));
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-20 text-[#0F2D28]">
        <Spinner size="lg" color="current" />
      </div>
    );
  }

  if (isError) {
    return <p className="py-20 text-center text-red-600">Couldn’t load products.</p>;
  }

  const products = data.data.data;
  const totalPages = data.data.metadata?.numberOfPages || 1;

  return (
    <div>
      <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">Products</h1>

      <div
        className={`mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 ${
          isPlaceholderData ? "opacity-60" : ""
        }`}
      >
        {products.map((product) => {
          const isInWishlist = wishlistIds.includes(product._id);

          return (
            <div
              key={product._id}
              className="relative flex min-w-0 flex-col rounded-2xl bg-white p-3 ring-1 ring-[#0F2D28]/10 transition hover:shadow-md"
            >
              <Link to={`/products/${product._id}`} className="block min-w-0">
                <img
                  src={product.imageCover}
                  alt={product.title}
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-xl object-cover"
                />
                <p className="mt-3 text-xs text-[#5B6B66]">{product.category.name}</p>
                <h2 className="truncate text-sm font-semibold text-[#16231F]">
                  {product.title}
                </h2>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-sm">
                  <div className="flex flex-wrap gap-2">
                    <span className="font-bold text-[#0F2D28]">
                      {product.priceAfterDiscount ?? product.price} EGP
                    </span>
                    {product.priceAfterDiscount && (
                      <span className="text-gray-400 line-through">{product.price}</span>
                    )}
                  </div>
                  <span className="text-[#5B6B66]">★ {product.ratingsAverage}</span>
                </div>
              </Link>

              {/* Wishlist (فوق الصورة من الجنب) */}
              <Button
                isIconOnly
                size="sm"
                variant="ghost"
                aria-label="Add to wishlist"
                isDisabled={wishlistId === product._id}
                onPress={() => addToWishlist(product._id)}
                className={`absolute right-5 top-5 bg-white/90 shadow hover:bg-white ${
                  isInWishlist ? "text-red-500" : "text-[#0F2D28]"
                }`}
              >
                {wishlistId === product._id ? (
                  <Spinner size="sm" color="current" />
                ) : (
                  <HeartIcon filled={isInWishlist} />
                )}
              </Button>

              <AddToCartButton productId={product._id} className="mt-3 w-full" />
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <Pagination page={page} pages={totalPages} onChange={changePage} />
      )}
    </div>
  );
}
