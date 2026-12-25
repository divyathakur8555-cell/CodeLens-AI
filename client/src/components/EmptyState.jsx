import { FileSearch } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyState({
  title = "Nothing here yet",
  description = "Start your first code review to see results here.",
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <FileSearch size={30} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <Link to="/new-review" className="primary-button">
        Start a review
      </Link>
    </div>
  );
}
