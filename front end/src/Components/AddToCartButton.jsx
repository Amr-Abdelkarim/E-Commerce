import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@heroui/react";
import { AuthContext } from "../Context/login";

export default function AddToCartButton({ productId, className = "" }) {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  function handleClick() {
    if (!token) {
      navigate("/login");
      return;
    }

    setLoading(true); // بدأ التحميل

    axios
      .post(
        "https://ecommerce.routemisr.com/api/v2/cart",
        { productId },
        { headers: { token } }
      )
      .then(() => {
        setAdded(true); // اتضاف، اظهر الصح
        setTimeout(() => setAdded(false), 2000); // شيلها بعد ثانيتين
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false); // خلص التحميل
      });
  }

  return (
    <Button
      onPress={handleClick}
      isLoading={loading}
      isDisabled={loading}
      radius="lg"
      className={`min-h-11 bg-[#0F2D28] px-4 text-xs font-semibold text-white sm:text-sm ${className}`}
    >
      {loading ? "Adding..." : added ? "Added ✓" : "Add to cart"}
    </Button>
  );
}