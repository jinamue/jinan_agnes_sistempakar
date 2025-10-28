// Daftar gejala dari tabel (kode G + nama)
const symptoms = [
  { id: "G1", name: "Fur licking" },
  { id: "G2", name: "Feather loss" },
  { id: "G3", name: "Scratching the skin" },
  { id: "G4", name: "Intense itching" },
  { id: "G5", name: "Thickening occurs in the skin" },
  { id: "G6", name: "Sores/scabs on the skin" },
  { id: "G7", name: "Skin redness (irritation)" },
  { id: "G8", name: "Biting the body" },
  { id: "G9", name: "Crusty or wrinkled skin" },
  { id: "G10", name: "Scales that develop into ring patches" },
  { id: "G11", name: "Red spots" },
  { id: "G12", name: "Exfoliation" },
  { id: "G13", name: "Baldness in several parts of the body" },
  { id: "G14", name: "Red-pepper-like granules" },
  { id: "G15", name: "Scabs especially on the hind legs" }
];

// tampilkan daftar gejala di halaman
const container = document.getElementById("symptom-container");
symptoms.forEach((s) => {
  const col = document.createElement("div");
  col.className = "col-md-4 mb-2";
  col.innerHTML = `
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="${s.id}" id="${s.id}">
      <label class="form-check-label" for="${s.id}">
        ${s.id} - ${s.name}
      </label>
    </div>`;
  container.appendChild(col);
});

document.getElementById("btn-diagnosa").addEventListener("click", async () => {
  const selected = document.querySelectorAll("input[type='checkbox']:checked");
  if (selected.length === 0) {
    alert("Silakan pilih minimal satu gejala.");
    return;
  }

  const user_evidence = {};
  selected.forEach((el) => (user_evidence[el.value] = 0.8)); // default CF user

  try {
  const res = await fetch("http://127.0.0.1:5000/api/diagnose", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_evidence }),
  });

  if (!res.ok) throw new Error(`Server error: ${res.status}`);

  const data = await res.json();
  console.log("Response dari Flask:", data);

  const hasil = document.getElementById("hasil");
  hasil.innerHTML = "";

  if (!data.result || Object.keys(data.result).length === 0) {
    hasil.innerHTML = `<p class="text-muted">Tidak ditemukan penyakit yang cocok.</p>`;
    return;
  }

  for (const [h, cf] of Object.entries(data.result)) {
    const persen = (cf * 100).toFixed(2);
    let warna = "bg-secondary";
    if (cf >= 0.75) warna = "bg-success";
    else if (cf >= 0.5) warna = "bg-warning";
    else warna = "bg-danger";

    hasil.innerHTML += `
      <div class="alert ${warna} text-white mb-2">
        <strong>${h}</strong> : ${persen}%
      </div>`;
  }
} catch (err) {
  console.error("Error:", err);
  alert("⚠️ Gagal konek ke server. Pastikan Flask sedang berjalan (port 5000).");
}

    });

    const data = await res.json();
    const hasil = document.getElementById("hasil");
    hasil.innerHTML = "";

    if (Object.keys(data.result).length === 0) {
      hasil.innerHTML = `<p class="text-muted">Tidak ditemukan penyakit yang cocok.</p>`;
      return;
    }

    for (const [h, cf] of Object.entries(data.result)) {
      const persen = (cf * 100).toFixed(2);
      let warna = "bg-secondary";
      if (cf >= 0.75) warna = "bg-success";
      else if (cf >= 0.5) warna = "bg-warning";
      else warna = "bg-danger";

      hasil.innerHTML += `
        <div class="alert ${warna} text-white mb-2">
          <strong>${h}</strong> : ${persen}%
        </div>`;
    }
