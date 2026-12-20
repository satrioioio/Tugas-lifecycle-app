import { useEffect, useRef, useState } from "react";

function PengajuanSurat({ onLifecycle, onSave }) {
  const [nim, setNim] = useState("");
  const [jenis, setJenis] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [hasil, setHasil] = useState(null);

  const firstRender = useRef(true);

  useEffect(() => {
    onLifecycle("Mounting: Form Pengajuan Surat ditampilkan");

    return () => {
      onLifecycle("Unmounting: Form Pengajuan Surat dilepas");
    };
  }, [onLifecycle]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    onLifecycle("Updating: Data Pengajuan Surat berubah");
  }, [nim, jenis, keperluan, onLifecycle]);

  function handleSubmit(event) {
    event.preventDefault();

    setHasil({ nim, jenis, keperluan });
    onSave("Pengajuan Surat", `NIM: ${nim} | Jenis: ${jenis}`);

    setNim("");
    setJenis("");
    setKeperluan("");
  }

  function handleReset() {
    setNim("");
    setJenis("");
    setKeperluan("");
    setHasil(null);
  }

  return (
    <section className="form-card">
      <h2>Form Pengajuan Surat</h2>
      <p>Ajukan surat administrasi mahasiswa.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="surat-nim">NIM</label>
            <input
              id="surat-nim"
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              placeholder="Masukkan NIM"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="surat-jenis">Jenis Surat</label>
            <select
              id="surat-jenis"
              value={jenis}
              onChange={(e) => setJenis(e.target.value)}
              required
            >
              <option value="">Pilih Jenis Surat</option>
              <option value="Surat Aktif Kuliah">Surat Aktif Kuliah</option>
              <option value="Surat Keterangan Mahasiswa">
                Surat Keterangan Mahasiswa
              </option>
              <option value="Surat Pengantar Magang">
                Surat Pengantar Magang
              </option>
            </select>
          </div>

          <div className="form-group full">
            <label htmlFor="surat-keperluan">Keperluan</label>
            <textarea
              id="surat-keperluan"
              value={keperluan}
              onChange={(e) => setKeperluan(e.target.value)}
              placeholder="Jelaskan keperluan surat"
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Kirim Pengajuan Surat
          </button>
          <button type="button" className="btn-reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil" role="status">
          <h3>Pengajuan Surat Berhasil Disimpan</h3>
          <p>
            <strong>NIM:</strong> {hasil.nim}
          </p>
          <p>
            <strong>Jenis Surat:</strong> {hasil.jenis}
          </p>
          <p>
            <strong>Keperluan:</strong> {hasil.keperluan}
          </p>
        </div>
      )}
    </section>
  );
}

export default PengajuanSurat;
