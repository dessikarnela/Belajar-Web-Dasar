// Pastikan JavaScript benar-benar aktif
alert("JavaScript berhasil dimuat!");

document.addEventListener("DOMContentLoaded", function () {

    // Ambil form
    const form = document.getElementById("formBelajar");

    // Jika form tidak ditemukan, hentikan script
    if (!form) {
        alert("Form tidak ditemukan! Pastikan id='formBelajar'");
        return;
    }

    // Saat form dikirim
    form.addEventListener("submit", function (e) {
        e.preventDefault(); // cegah reload

        // Ambil nilai input
        const nama = document.getElementById("nama").value;
        const email = document.getElementById("email").value;
        const materi = document.getElementById("materi").value;

        // Validasi sederhana
        if (nama === "" || email === "") {
            alert("Nama dan Email wajib diisi!");
            return;
        }

        // Tampilkan hasil (REAKSINYA DI SINI)
        alert(
            "FORM BERHASIL DIKIRIM!\n\n" +
            "Nama   : " + nama + "\n" +
            "Email  : " + email + "\n" +
            "Materi : " + materi
        );

        // Reset form
        form.reset();
    });

});
