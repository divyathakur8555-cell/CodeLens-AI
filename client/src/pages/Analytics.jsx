import { useEffect, useState } from "react";
import { BarChart3 } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import api from "../api";

export default function Analytics() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/reviews")
      .then((response) => {
        const data = response.data.reviews || response.data;
        setReviews(Array.isArray(data) ? data : []);
      })
      .catch((error) => console.error("Analytics error:", error))
      .finally(() => setLoading(false));
  }, []);

  const chartData = reviews
    .slice(0, 8)
    .reverse()
    .map((review, index) => ({
      name: `Review ${index + 1}`,
      score: Number(review.overall_score ?? review.score ?? 0),
    }));

  return (
    <section className="page-content">
      <div className="page-heading">
        <h2>Analytics</h2>
        <p>Understand your code quality performance.</p>
      </div>

      <div className="analytics-panel">
        <h3>
          <BarChart3 size={19} /> Review quality scores
        </h3>

        {loading ? (
          <p>Loading analytics...</p>
        ) : chartData.length === 0 ? (
          <p>No review data available yet.</p>
        ) : (
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#263449" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis domain={[0, 100]} stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="score" fill="#818cf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </section>
  );
}
