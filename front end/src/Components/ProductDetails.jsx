import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Button, Spinner } from "@heroui/react";
import AddToCartButton from "./AddToCartButton";
import HeartIcon from "./HeartIcon";
import Reviews from "./Reviews";
import { AuthContext } from "../Context/login";
import { WishlistContext } from "../Context/wishlist";

const WISHLIST_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";

export default function ProductDetails() {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const { setWishlistCount } = useContext(WishlistContext);
  const [activeImage, setActiveImage] = useState(null);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () =>
      axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`),
  });

  // Check Wishlist (عشان القلب يفضل أحمر بعد الـ refresh)
  function checkWishlist() {
    axios
      .get(WISHLIST_URL, { headers: { token } })
      .then((res) =>
        setIsInWishlist(res.data.data.some((item) => item._id === id))
      )
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    if (token) checkWishlist();
  }, [token, id]);

  // Add To Wishlist
  function addToWishlist(productId) {
    setWishlistLoading(true);

    axios
      .post(WISHLIST_URL, { productId }, { headers: { token } })
      .then((res) => {
        setWishlistCount(res.data.data.length);
        setIsInWishlist(true);
      })
      .catch((err) => console.log(err))
      .finally(() => setWishlistLoading(false));
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-20 text-[#0F2D28]">
        <Spinner size="lg" color="current" />
      </div>
    );
  }

  if (isError) {
    return <p className="py-20 text-center text-red-600">Couldn’t load the product.</p>;
  }

  const product = data.data.data;

  return (
    <div>
      <div className="grid gap-6 rounded-2xl bg-white p-4 sm:p-6 md:grid-cols-2 md:gap-10">
        <div className="min-w-0">
          <img
            src={activeImage ?? product.imageCover}
            alt={product.title}
            className="aspect-square w-full rounded-xl object-contain"
          />
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {product.images.map((image) => (
              <button key={image} type="button" onClick={() => setActiveImage(image)}>
                <img
                  src={image}
                  alt=""
                  className="h-16 w-16 min-w-16 rounded-lg border object-cover sm:h-20 sm:w-20 sm:min-w-20"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-sm text-[#5B6B66]">
            {product.category.name} | {product.brand?.name}
          </p>
          <h1 className="mt-2 break-words text-xl font-bold text-[#16231F] sm:text-3xl">
            {product.title}
          </h1>
          <p className="mt-4 whitespace-pre-line break-words text-sm text-[#5B6B66]">
            {product.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-[#0F2D28]">
                {product.priceAfterDiscount ?? product.price} EGP
              </span>
              {product.priceAfterDiscount && (
                <span className="text-gray-400 line-through">{product.price}</span>
              )}
            </div>
            <span className="text-sm text-[#5B6B66]">
              ★ {product.ratingsAverage} ({product.ratingsQuantity})
            </span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <AddToCartButton productId={product._id} className="w-full sm:w-auto" />

            <Button
              isIconOnly
              variant="ghost"
              aria-label="Add to wishlist"
              isDisabled={wishlistLoading}
              onPress={() => addToWishlist(product._id)}
              className={`border border-[#0F2D28]/20 ${
                isInWishlist ? "text-red-500" : "text-[#0F2D28]"
              }`}
            >
              {wishlistLoading ? (
                <Spinner size="sm" color="current" />
              ) : (
                <HeartIcon filled={isInWishlist} size={20} />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <Reviews productId={id} />
    </div>
  );
}