import { useCallback, useEffect, useState } from "react";
import api from "../api";

export default function useReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/reviews");
      const data = response.data.reviews || response.data;
      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load reviews.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const deleteReview = async (id) => {
    await api.delete(`/reviews/${id}`);
    setReviews((current) =>
      current.filter((review) => String(review.id) !== String(id)),
    );
  };

  return { reviews, loading, error, fetchReviews, deleteReview };
}
