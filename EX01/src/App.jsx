import Counter from "./components/Counter";

function App() {
  const student = {
    name: "Lục Thị Sen",
    mssv: "23734861",
    lop: "DHKTPM19B"
  };

  return (
    <div>
      <Header />

      <StudentInfo 
        name={student.name}
        mssv={student.mssv}
        lop={student.lop}
      />

      <Counter />

      <Footer />
    </div>
  );
}