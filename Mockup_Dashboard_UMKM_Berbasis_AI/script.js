let transaksi = [];
let stokProduk = {};

const BATAS_STOK_KRITIS = 10;
const PERIODE_PREDIKSI = 7; // hari

function simpanTransaksi() {
    const produk = document.getElementById("produk").value;
    const jumlah = parseFloat(document.getElementById("jumlah").value);
    const satuan = document.getElementById("satuan").value;
    const tanggal = document.getElementById("tanggal").value;
    const stokAwal = parseFloat(document.getElementById("stokAwal").value);

    if (!produk || !jumlah || !tanggal || !stokAwal) {
        alert("Lengkapi semua data!");
        return;
    }

    const key = produk + "_" + satuan;

    if (!stokProduk[key]) {
        stokProduk[key] = {
            stok: stokAwal,
            satuan: satuan
        };
    }

    stokProduk[key].stok -= jumlah;

    transaksi.push({
        produk,
        jumlah,
        satuan,
        tanggal
    });

    tampilkanTransaksi();
    cekStokKritis();
}

function tampilkanTransaksi() {
    const tabel = document.getElementById("tabelData");
    tabel.innerHTML = "";

    transaksi.forEach(t => {
        tabel.innerHTML += `
            <tr>
                <td>${t.produk}</td>
                <td>${t.jumlah}</td>
                <td>${t.satuan}</td>
                <td>${t.tanggal}</td>
            </tr>`;
    });
}

function cekStokKritis() {
    let peringatan = "";

    for (let key in stokProduk) {
        if (stokProduk[key].stok <= BATAS_STOK_KRITIS) {
            const [produk, satuan] = key.split("_");
            peringatan += `
                ⚠️ Stok <strong>${produk}</strong> tersisa 
                <strong>${stokProduk[key].stok} ${satuan}</strong><br>`;
        }
    }

    if (peringatan) {
        document.getElementById("hasilAI").innerHTML =
            `<h4>Notifikasi Stok Kritis</h4>${peringatan}`;
    }
}

function jalankanAI() {
    if (transaksi.length === 0) {
        alert("Belum ada transaksi!");
        return;
    }

    let dataProduk = {};

    transaksi.forEach(t => {
        const key = t.produk + "_" + t.satuan;
        if (!dataProduk[key]) {
            dataProduk[key] = {
                total: 0,
                hari: new Set()
            };
        }
        dataProduk[key].total += t.jumlah;
        dataProduk[key].hari.add(t.tanggal);
    });

    let output = "<h4>Hasil Prediksi AI (Moving Average)</h4>";

    for (let key in dataProduk) {
        const total = dataProduk[key].total;
        const jumlahHari = dataProduk[key].hari.size;
        const rataHarian = total / jumlahHari;
        const prediksi = Math.round(rataHarian * PERIODE_PREDIKSI);
        const stokSaatIni = stokProduk[key]?.stok || 0;
        const rekomendasi = prediksi - stokSaatIni;

        const [produk, satuan] = key.split("_");

        output += `
            <p>
                <strong>${produk}</strong><br>
                Rata-rata Harian: ${rataHarian.toFixed(2)} ${satuan}/hari<br>
                Prediksi ${PERIODE_PREDIKSI} hari: ${prediksi} ${satuan}<br>
                Stok Saat Ini: ${stokSaatIni} ${satuan}<br>
                Rekomendasi Restock: 
                <strong>${rekomendasi > 0 ? rekomendasi : 0} ${satuan}</strong>
            </p><hr>`;
    }

    document.getElementById("hasilAI").innerHTML = output;
}

function jalankanAI() {
    if (transaksi.length === 0) {
        alert("Belum ada transaksi!");
        return;
    }

    let dataProduk = {};

    transaksi.forEach(t => {
        const key = t.produk + "_" + t.satuan;
        if (!dataProduk[key]) {
            dataProduk[key] = {
                total: 0,
                hari: new Set()
            };
        }
        dataProduk[key].total += t.jumlah;
        dataProduk[key].hari.add(t.tanggal);
    });

    let output = "<h4>Hasil Prediksi AI & Status Restock</h4>";

    for (let key in dataProduk) {
        const total = dataProduk[key].total;
        const jumlahHari = dataProduk[key].hari.size;
        const rataHarian = total / jumlahHari;
        const prediksi = Math.round(rataHarian * PERIODE_PREDIKSI);
        const stokSaatIni = stokProduk[key]?.stok || 0;
        const rekomendasi = prediksi - stokSaatIni;

        const statusRestock = rekomendasi > 0 
            ? "🔴 Perlu Restock" 
            : "🟢 Stok Aman";

        const [produk, satuan] = key.split("_");

        output += `
            <p>
                <strong>${produk}</strong><br>
                Rata-rata Harian: ${rataHarian.toFixed(2)} ${satuan}/hari<br>
                Prediksi ${PERIODE_PREDIKSI} hari: ${prediksi} ${satuan}<br>
                Stok Saat Ini: ${stokSaatIni} ${satuan}<br>
                Rekomendasi Restock: 
                <strong>${rekomendasi > 0 ? rekomendasi : 0} ${satuan}</strong><br>
                Status: <strong>${statusRestock}</strong>
            </p><hr>`;
    }

    document.getElementById("hasilAI").innerHTML = output;
}
