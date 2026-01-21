document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Update Tahun Otomatis di Footer
    const tahunSpan = document.getElementById('tahun');
    if(tahunSpan) {
        tahunSpan.textContent = new Date().getFullYear();
    }

    // 2. LOGIKA ANIMASI ANGKA (COUNTER UP)
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // Semakin besar angka ini, semakin lambat animasinya

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target'); // Ambil target (misal: 15)
            const count = +counter.innerText; // Ambil posisi angka sekarang
            
            // Tentukan langkah kenaikan
            const inc = target / speed;

            if (count < target) {
                // Tambahkan angka sedikit demi sedikit
                counter.innerText = Math.ceil(count + inc);
                // Ulangi fungsi ini setiap 20ms
                setTimeout(updateCount, 20);
            } else {
                // Pastikan angka berhenti tepat di target
                counter.innerText = target;
            }
        };

        updateCount();
    });

    console.log("WebGIS Tunjungsekar Ready - Animasi Counter Aktif!");
});

// 3. LOGIKA TOMBOL "LIHAT SEMUA SEKOLAH"
    const btnLoadMore = document.getElementById('btnLoadMore');
    const hiddenItems = document.querySelectorAll('.extra-sekolah');

    if(btnLoadMore) {
        btnLoadMore.addEventListener('click', function() {
            // Tampilkan semua item tersembunyi
            hiddenItems.forEach(item => {
                item.classList.remove('d-none'); // Hapus class hidden
                item.classList.add('animate-fade-in'); // Tambah animasi
            });

            // Sembunyikan tombol setelah diklik
            this.style.display = 'none';
        });
    }