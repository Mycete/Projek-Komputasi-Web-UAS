// Tampilan halaman Login modern split-layout untuk Pengurus & Koordinator HIMAFORKA

export function renderLoginView() {
  return `
    <section class="login-shell">
      <div class="login-aside">
        <div class="login-aside-badge">HIMAFORKA UPJ · 2026/2027</div>
        <h1 class="login-aside-title">Kelola proker, RAB, dan LPJ dalam satu ruang kerja rapi.</h1>
        <p class="login-aside-desc">
          Akses khusus pengurus departemen, BPH, dan Koordinator Mahasiswa untuk mengelola pengajuan kegiatan secara transparan.
        </p>
        <ul class="login-features">
          <li>Alur persetujuan berjenjang dari Draft hingga Terpublikasi</li>
          <li>Pencatatan RAB, realisasi, dan selisih otomatis</li>
          <li>Audit trail riwayat setiap perubahan dan revisi</li>
        </ul>
      </div>

      <div class="login-panel">
        <div class="login-panel-head">
          <h2>Masuk ke ForkaTrack</h2>
          <p class="muted">Gunakan email atau NIM yang terdaftar di database himpunan.</p>
        </div>

        <form id="login-form" class="form-stack">
          <div class="field-group">
            <label for="login-identifier">Email atau NIM</label>
            <input type="text" id="login-identifier" placeholder="nama@himaforka.upj.ac.id" value="luthfi.ventura@himaforka.upj.ac.id" required />
          </div>

          <div class="field-group">
            <label for="login-pass">Password</label>
            <input type="password" id="login-pass" placeholder="Masukkan password" value="ForkaTrack2026!" required />
          </div>

          <button class="btn btn-primary btn-block" type="submit">Masuk ke Dashboard</button>
        </form>

        <div class="login-hints">
          <div class="login-hints-title">Akun Uji Coba · Password: <code>ForkaTrack2026!</code></div>
          <div class="hint-list">
            <div class="hint-item">
              <span class="dept-pill dept-ventura">VENTURA</span>
              <code>luthfi.ventura@himaforka.upj.ac.id</code>
            </div>
            <div class="hint-item">
              <span class="dept-pill dept-depresi">DEPRESI</span>
              <code>reza.depresi@himaforka.upj.ac.id</code>
            </div>
            <div class="hint-item">
              <span class="dept-pill dept-bph">BPH</span>
              <code>raihan.bph@himaforka.upj.ac.id</code>
            </div>
            <div class="hint-item">
              <span class="dept-pill dept-korma">KORMA</span>
              <code>korma.if@upj.ac.id</code>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
