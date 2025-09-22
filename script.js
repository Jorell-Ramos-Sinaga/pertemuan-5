const mahasiswa = [
  "Angela Vania Sugiyono",
  "Akmal Yusuf",
  "Denzel Daniels",
  "Maleka Ghaniya",
  "Jorell Ramos Sinaga",
];

const inputNama = document.getElementById("nama");
const suggestionsBox = document.getElementById("suggestions");

inputNama.addEventListener("input", function() {
  const query = this.value.toLowerCase();
  suggestionsBox.innerHTML = ""; // Kosongkan dulu

  if (query.length === 0) {
    return;
  }

  const filtered = mahasiswa.filter(nama => nama.toLowerCase().includes(query));

  filtered.forEach(nama => {
    const div = document.createElement("div");
    div.textContent = nama;
    div.addEventListener("click", function() {
      inputNama.value = nama;
      suggestionsBox.innerHTML = "";
    });
    suggestionsBox.appendChild(div);
  });
});
