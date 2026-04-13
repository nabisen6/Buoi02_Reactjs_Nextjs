export default function Form({ form, setForm }) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div>
      <h3>Form nhập</h3>

      <div>
        <label>Tên:</label>
        <br />
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nhập tên"
        />
      </div>

      <br />

      <div>
        <label>Email:</label>
        <br />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Nhập email"
        />
      </div>
    </div>
  );
}