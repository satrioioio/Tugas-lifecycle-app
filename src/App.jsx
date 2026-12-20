import { useCallback, useEffect, useState } from "react";
import "./App.css";

import PendaftaranMahasiswa from "./components/PendaftaranMahasiswa";
import PengajuanSurat from "./components/PengajuanSurat";
import PengajuanBeasiswa from "./components/PengajuanBeasiswa";
import PengajuanCuti from "./components/PengajuanCuti";

function App() {
  const [menu, setMenu] = useState("dashboard");
  const [logs, setLogs] = useState([]);
  const [dataPengajuan, setDataPengajuan] = useState([]);
  const [notification, setNotification] = useState("");

  const addLog = useCallback((message) => {
    const waktu = new Date().toLocaleTimeString("id-ID");

    setLogs((previous) =>
      [
        {
          id: Date.now() + Math.random(),
          waktu,
          message,
        },
        ...previous,
      ].slice(0, 10)
    );

    console.log(message);
  }, []);

  useEffect(() => {
    if (!notification) return;

    const timerId = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => {
      clearTimeout(timerId);
    };
  }, [notification]);

  function handleSave(judul, detail) {
    const waktu = new Date().toLocaleString("id-ID");

    setDataPengajuan((previous) => [
      ...previous,
      {
        id: Date.now() + Math.random(),
        judul,
        detail,
        waktu,
      },
    ]);

    setNotification(`${judul} berhasil dikirim!`);
  }

  return (
    <div className="app">
      <header className="header">
        <span className="header-badge">React Component Lifecycle</span>
        <h1>Campus Service</h1>
        <p>Sistem Layanan Administrasi Mahasiswa</p>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h3>Menu Utama</h3>
          <button
            className={`nav-btn ${menu === "dashboard" ? "active" : ""}`}
            onClick={() => setMenu("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={`nav-btn ${menu === "pendaftaran" ? "active" : ""}`}
            onClick={() => setMenu("pendaftaran")}
          >
            Pendaftaran Mahasiswa
          </button>
          <button
            className={`nav-btn ${menu === "surat" ? "active" : ""}`}
            onClick={() => setMenu("surat")}
          >
            Pengajuan Surat
          </button>
          <button
            className={`nav-btn ${menu === "beasiswa" ? "active" : ""}`}
            onClick={() => setMenu("beasiswa")}
          >
            Pengajuan Beasiswa
          </button>
          <button
            className={`nav-btn ${menu === "cuti" ? "active" : ""}`}
            onClick={() => setMenu("cuti")}
          >
            Pengajuan Cuti
          </button>
        </aside>

        <main className="content">
          {notification && (
            <div className="notification" role="status">
              {notification}
            </div>
          )}

          {menu === "dashboard" && (
            <section className="form-card">
              <h2>Dashboard</h2>
              <p>Selamat datang di Campus Service.</p>

              <div className="summary">
                <h3>{dataPengajuan.length}</h3>
                <p>Total pengajuan berhasil dikirim</p>
              </div>

              <h3 className="section-subtitle">Riwayat Pengajuan</h3>
              {dataPengajuan.length === 0 ? (
                <p className="empty-text">Belum ada pengajuan.</p>
              ) : (
                dataPengajuan.map((item) => (
                  <div className="history" key={item.id}>
                    <strong>{item.judul}</strong>
                    <p>{item.detail}</p>
                    <small>{item.waktu}</small>
                  </div>
                ))
              )}
            </section>
          )}

          {menu === "pendaftaran" && (
            <PendaftaranMahasiswa onLifecycle={addLog} onSave={handleSave} />
          )}

          {menu === "surat" && (
            <PengajuanSurat onLifecycle={addLog} onSave={handleSave} />
          )}

          {menu === "beasiswa" && (
            <PengajuanBeasiswa onLifecycle={addLog} onSave={handleSave} />
          )}

          {menu === "cuti" && (
            <PengajuanCuti onLifecycle={addLog} onSave={handleSave} />
          )}

          <section className="monitor">
            <h3>Monitoring Component Lifecycle</h3>
            <p>Aktivitas Mounting, Updating, dan Unmounting terbaru:</p>

            {logs.length === 0 ? (
              <p className="empty-text">Belum ada aktivitas.</p>
            ) : (
              logs.map((log) => (
                <div className="log" key={log.id}>
                  <span>{log.waktu}</span>
                  <p>{log.message}</p>
                </div>
              ))
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
