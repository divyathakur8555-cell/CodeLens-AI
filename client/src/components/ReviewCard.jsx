import { Link } from "react-router-dom";
import { ArrowUpRight, FileCode2 } from "lucide-react";
import SeverityBadge from "./SeverityBadge";

export default function ReviewCard({ review }) {
  const score = Number(review.overall_score ?? review.score ?? 0);

  return (
    <article className="review-card">
      <div className="review-card-heading">
        <div className="review-file-icon">
          <FileCode2 size={20} />
        </div>

        <div className="review-card-info">
          <h3>{review.title || review.filename || "Code Review"}</h3>
          <p>{review.language || "Unknown language"}</p>
        </div>

        <div className="review-score">{score}/100</div>
      </div>

      <p className="review-summary">
        {review.summary || "No summary available."}
      </p>

      <div className="review-card-footer">
        <SeverityBadge severity={review.severity || "medium"} />
        <Link to={`/reviews/${review.id}`} className="text-link">
          View report <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
