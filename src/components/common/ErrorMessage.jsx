export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null;

  return (
    <div style={{
      background: "#fef2f2",
      border: "1px solid #fecaca",
      borderRadius: "8px",
      padding: "12px 16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px",
      margin: "8px 0"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "16px" }}>⚠️</span>
        <p style={{ color: "#dc2626", fontSize: "14px", margin: 0 }}>
          {message}
        </p>
      </div>
      {onRetry && (
        <button onClick={onRetry} style={{
          background: "#dc2626",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "4px 12px",
          fontSize: "13px",
          cursor: "pointer"
        }}>
          Retry
        </button>
      )}
    </div>
  );
}