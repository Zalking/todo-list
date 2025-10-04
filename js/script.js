let notes = JSON.parse(localStorage.getItem("notes")) || [];
let sortAsc = true;

const form = document.getElementById("noteForm");
const table = document.getElementById("noteTable");
const searchInput = document.getElementById("searchInput");
const sortBtn = document.getElementById("sortBtn");
const exportBtn = document.getElementById("exportBtn");

// ---------------------- Render Notes ----------------------
function renderNotes() {
  table.innerHTML = "";

  let filtered = notes.filter(
    (note) =>
      note.judul.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      note.deskripsi.toLowerCase().includes(searchInput.value.toLowerCase())
  );

  if (filtered.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="4" class="p-4 text-gray-500">Tidak ada catatan</td>
      </tr>`;
    return;
  }

  filtered.forEach((note, index) => {
    table.innerHTML += `
      <tr class="hover:bg-gray-100">
        <td class="p-3 border">${note.judul}</td>
        <td class="p-3 border">${note.deskripsi}</td>
        <td class="p-3 border">${note.tanggal}</td>
        <td class="p-3 border space-x-2">
          <button onclick="editNote(${index})" 
            class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">
            Edit
          </button>
          <button onclick="deleteNote(${index})" 
            class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
            Hapus
          </button>
        </td>
      </tr>`;
  });
}

// ---------------------- Tambah Note ----------------------
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const judul = document.getElementById("judul").value.trim();
  const deskripsi = document.getElementById("deskripsi").value.trim();
  const tanggal = document.getElementById("tanggal").value;

  if (!judul || !deskripsi || !tanggal) {
    alert("Lengkapi semua field!");
    return;
  }

  notes.push({ judul, deskripsi, tanggal });
  localStorage.setItem("notes", JSON.stringify(notes));
  form.reset();
  renderNotes();
});

// ---------------------- Edit Note ----------------------
function editNote(index) {
  const note = notes[index];
  document.getElementById("judul").value = note.judul;
  document.getElementById("deskripsi").value = note.deskripsi;
  document.getElementById("tanggal").value = note.tanggal;

  // Hapus data lama agar bisa update
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}

// ---------------------- Hapus Note ----------------------
function deleteNote(index) {
  if (confirm("Yakin mau hapus catatan ini?")) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
  }
}

// ---------------------- Search, Sort, Export ----------------------
searchInput.addEventListener("input", renderNotes);

sortBtn.addEventListener("click", () => {
  notes.sort((a, b) =>
    sortAsc
      ? new Date(a.tanggal) - new Date(b.tanggal)
      : new Date(b.tanggal) - new Date(a.tanggal)
  );
  sortAsc = !sortAsc;
  renderNotes();
});

exportBtn.addEventListener("click", () => {
  if (notes.length === 0) return alert("Tidak ada catatan untuk diekspor!");

  let ws = XLSX.utils.json_to_sheet(notes);
  let wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Catatan");
  XLSX.writeFile(wb, "catatan.xlsx");
});

// ---------------------- Initial ----------------------
renderNotes();
