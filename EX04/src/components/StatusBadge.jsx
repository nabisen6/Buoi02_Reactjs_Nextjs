import "./StatusBadge.css";

export default function StatusBadge({ status }) {
  return (
    <div className={`badge ${status}`}>
      {status.toUpperCase()}
    </div>
  );
}