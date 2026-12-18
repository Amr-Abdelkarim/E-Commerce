import axios from "axios";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@heroui/react";

function getCategories() {
  return axios.get("https://ecommerce.routemisr.com/api/v1/categories");
}

export default function Categories() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20 text-[#0F2D28]">
        <Spinner size="lg" color="current" />
      </div>
    );
  }

  if (isError) {
    return <p className="py-20 text-center text-red-600">Couldn’t load categories.</p>;
  }

  const categories = data.data.data; // array (10 categories)

  return (
    <div>
      <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">Categories</h1>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category._id}
            to={`/categories/${category._id}`}
            className="flex min-w-0 flex-col rounded-2xl bg-white p-3 ring-1 ring-[#0F2D28]/10 transition hover:shadow-md"
          >
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-xl object-cover"
            />
            <h2 className="mt-3 truncate text-center text-sm font-semibold text-[#16231F]">
              {category.name}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
}