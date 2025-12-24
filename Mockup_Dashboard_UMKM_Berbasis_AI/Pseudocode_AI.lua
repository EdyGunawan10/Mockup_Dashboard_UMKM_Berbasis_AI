Algoritma Prediksi_Permintaan_dan_Restock

DEKLARASI:
    dataPenjualan, dataStok, dataProduk : array
    dataBersih : array
    hasilPrediksi, rekomendasiRestock : integer
    stokSaatIni, leadTime, kebutuhanStok : integer

DESKRIPSI:
    write "Ambil data penjualan"
    read dataPenjualan

    write "Ambil data stok"
    read dataStok

    write "Ambil data produk"
    read dataProduk

    write "Proses pembersihan data penjualan"
    DataBersih ← dataPenjualan

    write "Proses prediksi permintaan"
    hasilPrediksi ← ModelAI(dataBersih)

    write "Masukkan stok saat ini"
    read stokSaatIni

    write "Masukkan lead time"
    read leadTime

    kebutuhanStok ← hasilPrediksi * leadTime

    if stokSaatIni < kebutuhanStok then
        rekomendasiRestock ← kebutuhanStok - stokSaatIni
    else
        rekomendasiRestock ← 0
    end if

    write "Hasil prediksi permintaan: ", hasilPrediksi
    write "Rekomendasi restock: ", rekomendasiRestock

end Algoritma
