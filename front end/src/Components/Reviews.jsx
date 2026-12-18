import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Button, Spinner } from "@heroui/react";
import { AuthContext } from "../Context/login";

const API = "https://ecommerce.routemisr.com/api/v1";

export default function Reviews({ productId }) {
  const { token } = useContext(AuthContext);

  const [myId, setMyId] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [numberOfPages, setNumberOfPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // Get my id (عشان نعرف الريفيو بتاعي)
  function getMyId() {
    axios
      .get(`${API}/auth/verifyToken`, { headers: { token } })
      .then((res) => setMyId(res.data.decoded.id))
      .catch((err) => console.log(err));
  }

  // Get Reviews
  function getReviews(pageNumber) {
    axios
      .get(`${API}/products/${productId}/reviews`, {
        params: { page: pageNumber },
      })
      .then((res) => {
        setReviews(res.data.data);
        setTotal(res.data.results);
        setPage(pageNumber);
        setNumberOfPages(res.data.metadata.numberOfPages);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    getReviews(1);
  }, [productId]);

  useEffect(() => {
    if (token) getMyId();
  }, [token]);

  // Reset Form
  function resetForm() {
    setText("");
    setRating(5);
    setEditingId(null);
    setFormError("");
  }

  // Add Review
  function addReview() {
    axios
      .post(
        `${API}/products/${productId}/reviews`,
        { review: text, rating },
        { headers: { token } }
      )
      .then(() => {
        resetForm();
        getReviews(1);
      })
      .catch((err) => {
        setFormError(
          err.response?.data?.errors?.msg ||
            err.response?.data?.message ||
            "Something went wrong."
        );
      })
      .finally(() => setSaving(false));
  }

  // Update Review
  function updateReview() {
    axios
      .put(
        `${API}/reviews/${editingId}`,
        { review: text, rating },
        { headers: { token } }
      )
      .then(() => {
        resetForm();
        getReviews(page);
      })
      .catch((err) => {
        setFormError(
          err.response?.data?.errors?.msg ||
            err.response?.data?.message ||
            "Something went wrong."
        );
      })
      .finally(() => setSaving(false));
  }

  // Delete Review
  function deleteReview(reviewId) {
    axios
      .delete(`${API}/reviews/${reviewId}`, { headers: { token } })
      .then(() => {
        if (editingId === reviewId) resetForm();
        getReviews(1);
      })
      .catch((err) => console.log(err));
  }

  // Start Edit
  function startEdit(item) {
    setEditingId(item._id);
    setText(item.review);
    setRating(Math.round(item.rating));
    setFormError("");
  }

  // Submit (يضيف أو يعدل)
  function submitReview(e) {
    e.preventDefault();

    if (text.trim().length < 2) {
      setFormError("Write a review first.");
      return;
    }

    setSaving(true);
    setFormError("");

    if (editingId) {
      updateReview();
    } else {
      addReview();
    }
  }

  return (
    <div className="mt-10 min-w-0">
      <h2 className="text-xl font-bold">Reviews ({total})</h2>

      {/* Form */}
      {token ? (
        <form
          onSubmit={submitReview}
          className="mt-4 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm"
        >
          <h3 className="font-semibold">
            {editingId ? "Edit your review" : "Write a review"}
          </h3>

          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-32 rounded-lg border p-2"
          >
            <option value={5}>5 stars</option>
            <option value={4}>4 stars</option>
            <option value={3}>3 stars</option>
            <option value={2}>2 stars</option>
            <option value={1}>1 star</option>
          </select>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Share your experience..."
            className="w-full rounded-lg border p-2"
          />

          {formError && <p className="text-sm text-red-600">{formError}</p>}

          <div className="flex gap-2">
            <Button
              type="submit"
              color="primary"
              isLoading={saving}
              isDisabled={saving}
            >
              {editingId ? "Update" : "Submit"}
            </Button>

            {editingId && (
              <Button variant="flat" onPress={resetForm}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      ) : (
        <p className="mt-4 text-sm text-gray-500">
          <Link to="/login" className="font-semibold text-[#0F2D28] underline">
            Log in
          </Link>{" "}
          to write a review.
        </p>
      )}

      {/* List */}
      {loading && (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      )}

      {error && (
        <p className="py-10 text-center text-red-600">
          Couldn’t load reviews.
        </p>
      )}

      {!loading && !error && reviews.length === 0 && (
        <p className="py-10 text-center text-gray-500">No reviews yet.</p>
      )}

      <div className="mt-6 flex flex-col gap-4">
        {reviews.map((item) => (
          <div key={item._id} className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold">{item.user?.name}</p>
              <p className="font-bold text-yellow-500">
                {Math.round(item.rating)} / 5 ★
              </p>
            </div>

            <p className="mt-2 break-words">{item.review}</p>

            <p className="mt-2 text-xs text-gray-400">
              {item.createdAt.slice(0, 10)}
            </p>

            {item.user?._id === myId && (
              <div className="mt-3 flex gap-2">
                <Button
                  size="sm"
                  variant="flat"
                  onPress={() => startEdit(item)}
                >
                  Edit
                </Button>

                <Button
                  size="sm"
                  color="danger"
                  variant="light"
                  onPress={() => deleteReview(item._id)}
                >
                  Delete
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      {numberOfPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            size="sm"
            variant="bordered"
            isDisabled={page <= 1}
            onPress={() => getReviews(page - 1)}
          >
            Previous
          </Button>

          <span className="text-sm">
            {page} / {numberOfPages}
          </span>

          <Button
            size="sm"
            variant="bordered"
            isDisabled={page >= numberOfPages}
            onPress={() => getReviews(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}