import { useEffect, useRef, useState } from "react";

function PendaftaranMahasiswa({ onLifecycle, onSave }) {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [email, setEmail] = useState("");
  const [prodi, setProdi] = useState("");
  const [hasil, setHasil] = useState(null);

  const firstRender = useRef(true);

  useEffect(() => {
    onLifecycle("Mounting: Form Pendaftaran ditampilkan");

    return () => {
      onLifecycle("Unmounting: Form Pendaftaran dilepas");
    };
  }, [onLifecycle]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    onLifecycle("Updating: Data Pendaftaran berubah");
  }, [nama, nim, email, prodi, onLifecycle]);

  function handleSubmit(event) {
    event.preventDefault();

    setHasil({ nama, nim, email, prodi });
    onSave("Pendaftaran Mahasiswa", `Nama: ${nama} | NIM: ${nim}`);

    setNama("");
    setNim("");
    setEmail("");
    setProdi("");
  }

  function handleReset() {
    setNama("");
    setNim("");
    setEmail("");
    setProdi("");
    setHasil(null);
  }

  return (
    <section className="form-card">
      <h2>Form Pendaftaran Mahasiswa</h2>
      <p>Silakan masukkan data mahasiswa baru.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="daftar-nama">Nama Mahasiswa</label>
            <input
              id="daftar-nama"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Masukkan nama"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="daftar-nim">NIM</label>
            <input
              id="daftar-nim"
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              placeholder="Masukkan NIM"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="daftar-email">Email</label>
            <input
              id="daftar-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@kampus.ac.id"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="daftar-prodi">Program Studi</label>
            <select
              id="daftar-prodi"
              value={prodi}
              onChange={(e) => setProdi(e.target.value)}
              required
            >
              <option value="">Pilih Program Studi</option>
              <option value="Teknologi Rekayasa Perangkat Lunak">
                Teknologi Rekayasa Perangkat Lunak
              </option>
              <option value="Informatika">Informatika</option>
              <option value="Sistem Informasi">Sistem Informasi</option>
              <option value="Manajemen">Manajemen</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Daftarkan Mahasiswa
          </button>
          <button type="button" className="btn-reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil" role="status">
          <h3>Data Mahasiswa Berhasil Disimpan</h3>
          <p>
            <strong>Nama:</strong> {hasil.nama}
          </p>
          <p>
            <strong>NIM:</strong> {hasil.nim}
          </p>
          <p>
            <strong>Email:</strong> {hasil.email}
          </p>
          <p>
            <strong>Program Studi:</strong> {hasil.prodi}
          </p>
        </div>
      )}
    </section>
  );
}

export default PendaftaranMahasiswa;
