import { useState } from "react";
import Form from "./components/Form";
import Display from "./components/Display";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bài tập 03</h2>

      <Form form={form} setForm={setForm} />

      <hr />

      <Display form={form} />
    </div>
  );
}