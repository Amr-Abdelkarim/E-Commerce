import { useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@heroui/react";
import AddToCartButton from "./AddToCartButton";

const API = "https://ecommerce.routemisr.com/api/v1";

function getCategory(id) {
  return axios.get(`${API}/categories/${id}`);
}

function getSubCategories(id) {
  return axios.get(`${API}/categories/${id}/subcategories`);
}

function getProducts(id) {
  return axios.get(`${API}/products?category[in]=${id}`);
}

export default function SubCategories() {
  const { id } = useParams();
  const [activeSub, setActiveSub] = useState(null); // null = All

  const category = useQuery({
    queryKey: ["category", id],
    queryFn: () => getCategory(id),
  });

  const subs = useQuery({
    queryKey: ["subcategories", id],
    queryFn: () => getSubCategories(id),
  });

  const productsQuery = useQuery({
    queryKey: ["category-products", id],
    queryFn: () => getProducts(id),
  });

  if (category.isLoading || subs.isLoading || productsQuery.isLoading) {
    return (
      <div className="flex justify-center py-20 text-[#0F2D28]">
        <Spinner size="lg" color="current" />
      </div>
    );
  }

  if (category.isError || subs.isError || productsQuery.isError) {
    return <p className="py-20 text-center text-red-600">Couldn’t load this category.</p>;
  }

  const categoryData = category.data.data.data;
  const allSubs = subs.data.data.data;
  const products = productsQuery.data.data.data;

  // نسيب الساب كاتجوري اللي ليها منتجات في الكاتجوري دي بس
  const subCategories = allSubs.filter(
    (sub) =>
      products.filter(
        (product) =>
          product.subcategory.filter((item) => item._id === sub._id).length > 0
      ).length > 0
  );

  // لو اختار ساب كاتجوري نفلتر، غير كده نعرض الكل
  const visibleProducts = activeSub
    ? products.filter(
        (product) =>
          product.subcategory.filter((item) => item._id === activeSub).length > 0
      )
    : products;

  return (
    <div>
      <Link to="/categories" className="text-sm text-[#5B6B66] hover:underline">
        ← Back to categories
      </Link>

      {/* Category */}
      <div className="mt-4 flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-[#0F2D28]/10">
        <img
          src={categoryData.image}
          alt={categoryData.name}
          className="h-20 w-20 rounded-xl object-cover sm:h-28 sm:w-28"
        />
        <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">{categoryData.name}</h1>
      </div>

      {/* SubCategories */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveSub(null)}
          className={`rounded-full px-4 py-1 text-sm ring-1 ring-[#0F2D28]/20 ${
            activeSub === null ? "bg-[#0F2D28] text-white" : "bg-white text-[#0F2D28]"
          }`}
        >
          All
        </button>

        {subCategories.map((sub) => (
          <button
            key={sub._id}
            onClick={() => setActiveSub(sub._id)}
            className={`rounded-full px-4 py-1 text-sm ring-1 ring-[#0F2D28]/20 ${
              activeSub === sub._id ? "bg-[#0F2D28] text-white" : "bg-white text-[#0F2D28]"
            }`}
          >
            {sub.name}
          </button>
        ))}
      </div>

      {/* Products */}
      {visibleProducts.length === 0 ? (
        <p className="py-16 text-center text-[#5B6B66]">No products here yet.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {visibleProducts.map((product) => (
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
                <h2 className="mt-3 truncate text-sm font-semibold text-[#16231F]">
                  {product.title}
                </h2>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="font-bold text-[#0F2D28]">
                    {product.priceAfterDiscount ?? product.price} EGP
                  </span>
                  <span className="text-[#5B6B66]">★ {product.ratingsAverage}</span>
                </div>
              </Link>

              <AddToCartButton productId={product._id} className="mt-3 w-full" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}