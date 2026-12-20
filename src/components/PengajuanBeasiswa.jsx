import { useEffect, useRef, useState } from "react";

function PengajuanBeasiswa({ onLifecycle, onSave }) {
  const [nim, setNim] = useState("");
  const [jenis, setJenis] = useState("");
  const [alasan, setAlasan] = useState("");
  const [hasil, setHasil] = useState(null);

  const firstRender = useRef(true);

  useEffect(() => {
    onLifecycle("Mounting: Form Beasiswa ditampilkan");

    return () => {
      onLifecycle("Unmounting: Form Beasiswa dilepas");
    };
  }, [onLifecycle]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    onLifecycle("Updating: Data Form Beasiswa berubah");
  }, [nim, jenis, alasan, onLifecycle]);

  function handleSubmit(event) {
    event.preventDefault();

    setHasil({ nim, jenis, alasan });
    onSave("Pengajuan Beasiswa", `NIM: ${nim} | Jenis: ${jenis}`);

    setNim("");
    setJenis("");
    setAlasan("");
  }

  function handleReset() {
    setNim("");
    setJenis("");
    setAlasan("");
    setHasil(null);
  }

  return (
    <section className="form-card">
      <h2>Form Pengajuan Beasiswa</h2>
      <p>Lengkapi informasi pengajuan beasiswa.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="bea-nim">NIM</label>
            <input
              id="bea-nim"
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              placeholder="Masukkan NIM"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="bea-jenis">Jenis Beasiswa</label>
            <select
              id="bea-jenis"
              value={jenis}
              onChange={(e) => setJenis(e.target.value)}
              required
            >
              <option value="">Pilih Beasiswa</option>
              <option value="Beasiswa Prestasi">Beasiswa Prestasi</option>
              <option value="Beasiswa KIP">Beasiswa KIP</option>
              <option value="Beasiswa Bantuan Pendidikan">
                Beasiswa Bantuan Pendidikan
              </option>
            </select>
          </div>

          <div className="form-group full">
            <label htmlFor="bea-alasan">Alasan Pengajuan</label>
            <textarea
              id="bea-alasan"
              value={alasan}
              onChange={(e) => setAlasan(e.target.value)}
              placeholder="Tuliskan alasan pengajuan"
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Kirim Pengajuan Beasiswa
          </button>
          <button type="button" className="btn-reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil" role="status">
          <h3>Pengajuan Beasiswa Berhasil Disimpan</h3>
          <p>
            <strong>NIM:</strong> {hasil.nim}
          </p>
          <p>
            <strong>Jenis Beasiswa:</strong> {hasil.jenis}
          </p>
          <p>
            <strong>Alasan:</strong> {hasil.alasan}
          </p>
        </div>
      )}
    </section>
  );
}

export default PengajuanBeasiswa;
