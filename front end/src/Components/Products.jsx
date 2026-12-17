import axios from "axios";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@heroui/react";
import AddToCartButton from "./AddToCartButton";

function getProducts() {
  return axios.get("https://ecommerce.routemisr.com/api/v1/products");
}

export default function Products() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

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

  return (
    <div>
      <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">Products</h1>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product._id}
            className="flex min-w-0 flex-col rounded-2xl bg-white p-3 ring-1 ring-[#0F2D28]/10 transition hover:shadow-md"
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

            <AddToCartButton productId={product._id} className="mt-3 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}