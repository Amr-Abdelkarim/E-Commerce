import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@heroui/react";
import AddToCartButton from "./AddToCartButton";

const API = "https://ecommerce.routemisr.com/api/v1";

function getBrand(id) {
  return axios.get(`${API}/brands/${id}`);
}

function getProducts(id) {
  return axios.get(`${API}/products?brand=${id}`);
}

export default function BrandDetails() {
  const { id } = useParams();

  const brand = useQuery({
    queryKey: ["brand", id],
    queryFn: () => getBrand(id),
  });

  const productsQuery = useQuery({
    queryKey: ["brand-products", id],
    queryFn: () => getProducts(id),
  });

  if (brand.isLoading || productsQuery.isLoading) {
    return (
      <div className="flex justify-center py-20 text-[#0F2D28]">
        <Spinner size="lg" color="current" />
      </div>
    );
  }

  if (brand.isError || productsQuery.isError) {
    return <p className="py-20 text-center text-red-600">Couldn’t load this brand.</p>;
  }

  const brandData = brand.data.data.data;
  const products = productsQuery.data.data.data;

  return (
    <div>
      <Link to="/brands" className="text-sm text-[#5B6B66] hover:underline">
        ← Back to brands
      </Link>

      {/* Brand */}
      <div className="mt-4 flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-[#0F2D28]/10">
        <img
          src={brandData.image}
          alt={brandData.name}
          className="h-20 w-20 rounded-xl object-contain sm:h-28 sm:w-28"
        />
        <div>
          <h1 className="text-xl font-bold text-[#16231F] sm:text-2xl">{brandData.name}</h1>
          <p className="text-sm text-[#5B6B66]">{products.length} products</p>
        </div>
      </div>

      {/* Products */}
      {products.length === 0 ? (
        <p className="py-16 text-center text-[#5B6B66]">No products for this brand yet.</p>
      ) : (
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