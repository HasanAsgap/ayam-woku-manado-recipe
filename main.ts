// Ayam Woku Manado — one concrete Indonesian recipe.
// Writes the recipe as UTF-8 text to /output/entry.txt (gate: 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `AYAM WOKU MANADO
2 porsi, wajan 26 cm, 30 menit

Ayam empuk, kuah pedas-wangi: rawit menggigit, daun jeruk dan kemangi segar, santan gurih.

Bahan
Ayam kampung 500 g potong 8; santan 200 ml; air 150 ml; kemangi 15 g; daun jeruk 4 sobek; serai 1 geprek.
Bumbu halus: rawit 8, keriting 4, bawang merah 6, bawang putih 3, kunyit 3 cm, jahe 2 cm, kemiri 2, garam 1 sdt, gula 1 sdt.

1. Tumis bumbu halus, serai, daun jeruk, 2 sdm minyak, api sedang 3 menit, sampai harum.
2. Masukkan ayam, aduk 2 menit sampai memutih.
3. Tuang santan dan air; didihkan (3 menit), kecilkan, masak 18 menit sampai kuah susut setengah dan ayam empuk, garpu mudah tembus.
4. Cicipi, tambah garam bila kurang; masukkan kemangi, aduk 30 detik sampai layu, angkat. Diamkan 3 menit, sajikan dengan nasi.

Variasi: tahu-tempe goreng 400 g ganti ayam, masak 10 menit.
Tips: kemangi terakhir, wanginya hilang bila masuk awal; jangan sering diaduk, ayam hancur, santan pecah; api kecil setelah mendidih, santan tak pecah.`;

// The gate counts characters, not bytes: refuse to emit an over-long entry.
if ([...recipe].length < 1 || [...recipe].length > 1000 || recipe.trim().length === 0) {
  throw new Error(`entry length ${[...recipe].length} chars is outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`chars=${[...recipe].length} bytes=${Buffer.byteLength(recipe, "utf8")}`);
