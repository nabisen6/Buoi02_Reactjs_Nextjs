function StudentInfo({ name, mssv, lop }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", marginTop: "20px" }}>
      <h2>Thông tin sinh viên</h2>
      <p><b>Họ tên:</b> {name}</p>
      <p><b>MSSV:</b> {mssv}</p>
      <p><b>Lớp:</b> {lop}</p>
    </div>
  );
}

export default StudentInfo;