const textElement = document.getElementById('typing-text');
        const textToType = textElement.innerText;
        textElement.innerText = ''; // Kosongkan teks awal
        
        let i = 0;
        function typeWriter() {
            if (i < textToType.length) {
                textElement.innerHTML += textToType.charAt(i);
                i++;
                setTimeout(typeWriter,90); // Kecepatan mengetik (semakin kecil semakin cepat)
            }
        }

        // Mulai mengetik saat halaman selesai dimuat
        window.onload = function() {
            setTimeout(typeWriter, 500); // Delay sedikit sebelum mulai
        };
        // Fungsi untuk menjalankan animasi
        const runCounter = (el) => {
            const target = +el.getAttribute('data-target'); // Ambil angka akhir
            const duration = 2500; // ATUR DURASI DISINI (2500ms = 2.5 detik)
            
            const startTime = performance.now();

            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                
                // Hitung progress (0 sampai 1)
                const progress = Math.min(elapsed / duration, 1);
                
                // --- RUMUS EASE OUT (Cubic) ---
                // Ini membuat gerakan cepat di awal, lalu melambat drastis di akhir
                const ease = 1 - Math.pow(1 - progress, 4); 

                // Hitung angka saat ini berdasarkan progress
                const current = Math.floor(ease * target);
                el.innerText = current;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    el.innerText = target; // Pastikan angka akhir pas
                }
            };

            requestAnimationFrame(updateCounter);
        };

        // Intersection Observer (Agar animasi jalan saat di-scroll)
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.counter');
                    counters.forEach(counter => runCounter(counter));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 }); 

        const statsSection = document.querySelector('.mt-5.d-flex');
        if (statsSection) {
            observer.observe(statsSection);
        }