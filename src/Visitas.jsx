function Visitas() {
  let visitas = 0;
  return (
    <button onClick={() => { visitas = visitas + 1; console.log(visitas); }}>
      Visitas: {visitas}
    </button>
  );
}

export default Visitas;