import { useState } from "react";
import StatusBadge from "./components/StatusBadge";

export default function App() {
  const [status, setStatus] = useState("online");

  const toggleStatus = () => {
    if (status === "online") setStatus("busy");
    else if (status === "busy") setStatus("offline");
    else setStatus("online");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bài tập 04</h2>

      <StatusBadge status={status} />

      <br />

      <button onClick={toggleStatus}>
        Đổi trạng thái
      </button>
    </div>
  );
}