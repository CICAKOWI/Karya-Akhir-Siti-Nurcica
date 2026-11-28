// Angka berasal dari notebook v3 (1 seed, konfigurasi sama untuk kedua model).
// Perbarui bagian ini bila pelatihan diulang dengan lebih banyak seed.

const hasil = [
  {
    model: 'MobileNetV2',
    terpilih: true,
    publik: { persen: 99.53, benar: 637, dari: 640 },
    tulisan: { persen: 98.96, benar: 95, dari: 96 },
    parameter: '2.298.976',
    ukuran: '9,33 MB',
    tflite: '2,43 MB (kuantisasi)',
  },
  {
    model: 'EfficientNet-B0',
    terpilih: false,
    publik: { persen: 99.53, benar: 637, dari: 640 },
    tulisan: { persen: 100.0, benar: 96, dari: 96 },
    parameter: '4.090.563',
    ukuran: '16,41 MB',
    tflite: 'Tidak diekspor',
  },
];

// Akurasi pada tulisan tangan penulis baru di tiga tahap eksperimen
const riwayat = [
  { model: 'MobileNetV2', nilai: [76.04, 87.5, 98.96] },
  { model: 'EfficientNet-B0', nilai: [77.08, 97.92, 100.0] },
];
const tahap = ['Sebelum penyelarasan domain', 'Setelah penyelarasan domain', 'Dengan perbaikan protokol pelatihan'];

const fmt = (n: number) => n.toFixed(2).replace('.', ',');

export function ModelEvaluation() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <header className="mb-8">
        <h1 className="judul-halaman">Evaluasi model</h1>
        <p className="pengantar mt-3">
          Dua model dibandingkan dengan data latih, aturan pelatihan, dan data uji yang sama.
          Data uji tulisan tangan berasal dari penulis yang tidak ada di data latih maupun
          validasi.
        </p>
      </header>

      <p className="max-w-[75ch] text-sm bg-kunyit/15 border border-kunyit/50 rounded-md px-4 py-3 mb-10">
        Hasil ini dari satu kali pelatihan dan 96 citra uji tulisan tangan, sehingga satu citra
        saja mengubah akurasi sebesar 1,04 poin. Anggap angka ini sebagai temuan awal.
      </p>

      {/* Tabel utama */}
      <section aria-labelledby="hasil-uji">
        <h2 id="hasil-uji" className="font-display font-semibold text-tarum text-2xl mb-4">
          Akurasi pada data uji
        </h2>
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[46rem] text-left text-[0.95rem]">
            <caption className="sr-only">Perbandingan akurasi, ukuran, dan jumlah parameter kedua model</caption>
            <thead className="bg-kertas-dalam text-teks-redup text-sm">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Model</th>
                <th scope="col" className="px-4 py-3 font-semibold">Citra publik</th>
                <th scope="col" className="px-4 py-3 font-semibold">Tulisan tangan penulis baru</th>
                <th scope="col" className="px-4 py-3 font-semibold">Parameter</th>
                <th scope="col" className="px-4 py-3 font-semibold">Berkas .keras</th>
                <th scope="col" className="px-4 py-3 font-semibold">TFLite</th>
              </tr>
            </thead>
            <tbody>
              {hasil.map((h) => (
                <tr key={h.model} className="border-t border-garis">
                  <th scope="row" className="px-4 py-4 font-display font-semibold text-tarum">
                    {h.model}
                    {h.terpilih && (
                      <span className="mt-1.5 block w-fit text-xs font-semibold bg-kunyit text-tarum rounded px-2 py-0.5">
                        Dipakai di situs
                      </span>
                    )}
                  </th>
                  <td className="px-4 py-4 tabular-nums">
                    <strong>{fmt(h.publik.persen)}%</strong>
                    <span className="block text-sm text-teks-redup">{h.publik.benar} dari {h.publik.dari}</span>
                  </td>
                  <td className="px-4 py-4 tabular-nums">
                    <strong>{fmt(h.tulisan.persen)}%</strong>
                    <span className="block text-sm text-teks-redup">{h.tulisan.benar} dari {h.tulisan.dari}</span>
                  </td>
                  <td className="px-4 py-4 tabular-nums">{h.parameter}</td>
                  <td className="px-4 py-4 tabular-nums">{h.ukuran}</td>
                  <td className="px-4 py-4">{h.tflite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Keputusan */}
      <section className="mt-10 grid lg:grid-cols-[1fr_1fr] gap-6" aria-labelledby="keputusan">
        <div className="panel p-6">
          <h2 id="keputusan" className="font-display font-semibold text-tarum text-2xl">
            Mengapa MobileNetV2 yang dipakai
          </h2>
          <p className="mt-3 text-teks-redup">
            Selisih akurasi tulisan tangan hanya satu citra (1,04 poin), dan uji McNemar tidak
            menunjukkan perbedaan yang berarti antara kedua model (p = 1,0). Karena kemampuan
            keduanya setara, dipilih yang lebih ringan: parameternya 43,8% lebih sedikit dan
            berkasnya 7,08 MB lebih kecil.
          </p>
          <p className="mt-3 text-teks-redup">
            Aturan pilihnya ditetapkan sebelum hasil pelatihan akhir keluar: bila selisih akurasi
            tulisan tangan kurang dari 2 poin, model yang lebih ringan dipilih.
          </p>
        </div>

        <div className="panel p-6">
          <h2 className="font-display font-semibold text-tarum text-2xl">Kesalahan yang tersisa</h2>
          <ul className="mt-3 space-y-2 text-teks-redup">
            <li>
              <strong className="text-teks">Citra publik:</strong> kedua model salah pada tiga
              citra yang sama, yaitu ta dibaca xa, va dibaca ba, dan wa dibaca sa.
            </li>
            <li>
              <strong className="text-teks">Tulisan tangan:</strong> MobileNetV2 salah satu
              citra (e_taling dibaca a). EfficientNet-B0 tidak salah.
            </li>
          </ul>
        </div>
      </section>

      {/* Riwayat */}
      <section className="mt-10" aria-labelledby="riwayat">
        <h2 id="riwayat" className="font-display font-semibold text-tarum text-2xl">
          Perbaikan pada tulisan tangan penulis baru
        </h2>
        <p className="mt-2 text-teks-redup max-w-[65ch]">
          Tanpa menambah data latih, akurasi pada tulisan tangan naik di setiap tahap perbaikan.
        </p>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {riwayat.map((r) => (
            <div key={r.model} className="panel p-6">
              <h3 className="font-display font-semibold text-tarum text-lg mb-4">{r.model}</h3>
              <ul className="space-y-4">
                {r.nilai.map((n, i) => (
                  <li key={tahap[i]}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-teks-redup">{tahap[i]}</span>
                      <strong className="tabular-nums text-teks">{fmt(n)}%</strong>
                    </div>
                    <div className="h-3 rounded-full bg-kertas-dalam overflow-hidden" role="presentation">
                      <div
                        className={`h-full rounded-full ${i === 2 ? 'bg-kunyit' : 'bg-kunyit/35'}`}
                        style={{ width: `${n}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Data */}
      <section className="mt-10 panel p-6" aria-labelledby="data">
        <h2 id="data" className="font-display font-semibold text-tarum text-2xl">Data yang dipakai</h2>
        <dl className="mt-5 grid sm:grid-cols-3 gap-6">
          <div>
            <dd className="font-display font-bold text-tarum text-3xl">6.079</dd>
            <dt className="text-sm text-teks-redup mt-1">citra, dalam 32 kelas aksara</dt>
          </div>
          <div>
            <dd className="font-display font-bold text-tarum text-3xl">5.760</dd>
            <dt className="text-sm text-teks-redup mt-1">citra dari sumber publik</dt>
          </div>
          <div>
            <dd className="font-display font-bold text-tarum text-3xl">319</dd>
            <dt className="text-sm text-teks-redup mt-1">tulisan tangan dari 10 siswa, dibagi per penulis</dt>
          </div>
        </dl>
      </section>
    </div>
  );
}
