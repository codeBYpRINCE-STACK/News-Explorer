import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null;

  const isRateLimit = message.includes("429") || message.toLowerCase().includes("quota");

  return (
    <div className="surface-card p-4 my-4 text-center" role="alert">
      <AlertTriangle size={32} className="text-warning mb-2" aria-hidden="true" />
      <h2 className="h5 editorial-heading">Unable to Load Articles</h2>
      <p className="text-editorial-secondary mb-3 mx-auto" style={{ maxWidth: "540px" }}>
        {message}
      </p>
      {onRetry && !isRateLimit && (
        <button
          type="button"
          className="btn btn-sm btn-primary d-inline-flex align-items-center gap-1"
          onClick={onRetry}
        >
          <RotateCcw size={14} />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}