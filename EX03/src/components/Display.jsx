export default function Display({ form }) {
  return (
    <div>
      <h3>Dữ liệu hiển thị</h3>

      <p><b>Tên:</b> {form.name}</p>
      <p><b>Email:</b> {form.email}</p>
    </div>
  );
}