import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

export default function Toast({ message, type = "success", onClose }) {
  const Icon = icons[type] || Info;

  if (!message) return null;

  return (
    <div className={`toast toast-${type}`} role="status">
      <Icon size={20} />
      <span>{message}</span>
      <button onClick={onClose} aria-label="Close notification">
        <X size={16} />
      </button>
    </div>
  );
}
