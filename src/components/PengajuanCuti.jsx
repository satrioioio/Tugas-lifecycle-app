import { useEffect, useRef, useState } from "react";

function PengajuanCuti({ onLifecycle, onSave }) {
  const [nim, setNim] = useState("");
  const [semester, setSemester] = useState("");
  const [alasan, setAlasan] = useState("");
  const [hasil, setHasil] = useState(null);

  const firstRender = useRef(true);

  useEffect(() => {
    onLifecycle("Mounting: Form Pengajuan Cuti ditampilkan");

    return () => {
      onLifecycle("Unmounting: Form Pengajuan Cuti dilepas");
    };
  }, [onLifecycle]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    onLifecycle("Updating: Data Pengajuan Cuti berubah");
  }, [nim, semester, alasan, onLifecycle]);

  function handleSubmit(event) {
    event.preventDefault();

    setHasil({ nim, semester, alasan });
    onSave("Pengajuan Cuti", `NIM: ${nim} | Semester: ${semester}`);

    setNim("");
    setSemester("");
    setAlasan("");
  }

  function handleReset() {
    setNim("");
    setSemester("");
    setAlasan("");
    setHasil(null);
  }

  return (
    <section className="form-card">
      <h2>Form Pengajuan Cuti</h2>
      <p>Ajukan cuti akademik dengan mengisi data secara lengkap.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="cuti-nim">NIM</label>
            <input
              id="cuti-nim"
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              placeholder="Masukkan NIM"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="cuti-semester">Semester</label>
            <select
              id="cuti-semester"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              required
            >
              <option value="">Pilih Semester</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
              <option value="5">Semester 5</option>
              <option value="6">Semester 6</option>
              <option value="7">Semester 7</option>
            </select>
          </div>

          <div className="form-group full">
            <label htmlFor="cuti-alasan">Alasan Cuti</label>
            <textarea
              id="cuti-alasan"
              value={alasan}
              onChange={(e) => setAlasan(e.target.value)}
              placeholder="Tuliskan alasan cuti"
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Kirim Pengajuan Cuti
          </button>
          <button type="button" className="btn-reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil" role="status">
          <h3>Pengajuan Cuti Berhasil Disimpan</h3>
          <p>
            <strong>NIM:</strong> {hasil.nim}
          </p>
          <p>
            <strong>Semester:</strong> {hasil.semester}
          </p>
          <p>
            <strong>Alasan Cuti:</strong> {hasil.alasan}
          </p>
        </div>
      )}
    </section>
  );
}

export default PengajuanCuti;
