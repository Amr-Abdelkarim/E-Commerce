import axios from "axios";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@heroui/react";

function getBrands() {
  return axios.get("https://ecommerce.routemisr.com/api/v1/brands?limit=60");
}

export default function Brands() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["brands"],
    queryFn: getBrands,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20 text-[#0F2D28]">
        <Spinner size="lg" color="current" />
      </div>
    );
  }

  if (isError) {
    return <p className="py-20 text-center text-red-600">Couldn’t load brands.</p>;
  }

  const brands = data.data.data;

  return (
    <div>
      <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">Brands</h1>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            to={`/brands/${brand._id}`}
            className="flex min-w-0 flex-col rounded-2xl bg-white p-3 ring-1 ring-[#0F2D28]/10 transition hover:shadow-md"
          >
            <img
              src={brand.image}
              alt={brand.name}
              loading="lazy"
              className="aspect-square w-full rounded-xl object-contain"
            />
            <h2 className="mt-3 truncate text-center text-sm font-semibold text-[#16231F]">
              {brand.name}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
}