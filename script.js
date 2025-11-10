// Inisialisasi Particles.js
document.addEventListener('DOMContentLoaded', function() {
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 80,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#ffffff"
            },
            "shape": {
                "type": "circle",
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                }
            },
            "opacity": {
                "value": 0.5,
                "random": false,
                "anim": {
                    "enable": true,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 2,
                    "size_min": 0.1,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#ffffff",
                "opacity": 0.4,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 2,
                "direction": "none",
                "random": false,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": false,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "grab"
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },
            "modes": {
                "grab": {
                    "distance": 140,
                    "line_linked": {
                        "opacity": 1
                    }
                },
                "push": {
                    "particles_nb": 4
                }
            }
        },
        "retina_detect": true
    });

    // Smooth scrolling untuk navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Efek parallax untuk hero section
    window.addEventListener('scroll', function() {
        const scrollPosition = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            hero.style.backgroundPositionY = scrollPosition * 0.5 + 'px';
        }
    });

    // Modal functionality
    const modal = document.getElementById('kegiatan-modal');
    const closeModal = document.querySelector('.close');

    closeModal.onclick = function() {
        modal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});

// Fungsi untuk menampilkan detail kegiatan
function showKegiatan(kegiatan) {
    const modal = document.getElementById('kegiatan-modal');
    const detailContainer = document.getElementById('kegiatan-detail');
    
    let content = '';
    
    switch(kegiatan) {
        case 'senam':
            content = `
                <h3>Senam Sehat</h3>
                <img src="https://placehold.co/500x300/7b68ee/ffffff?text=Senam+Sehat" alt="Senam Sehat">
                <p>Kegiatan senam sehat pagi ini dilakukan setiap hari Senin dan Kamis di halaman sekolah. Tujuan dari kegiatan ini adalah untuk meningkatkan kebugaran tubuh siswa dan menciptakan suasana sekolah yang ceria dan penuh semangat.</p>
                <p>Seluruh siswa dari kelas 1 hingga kelas 6 berpartisipasi aktif dalam kegiatan ini. Setiap kelas bergiliran memimpin senam, sehingga menumbuhkan rasa tanggung jawab dan kerja sama antar siswa.</p>
            `;
            break;
        case 'pramuka':
            content = `
                <h3>Kegiatan Pramuka</h3>
                <img src="https://placehold.co/500x300/ff6b6b/ffffff?text=Pramuka" alt="Pramuka">
                <p>Kegiatan pramuka dilaksanakan setiap hari Sabtu pagi sebagai ekstrakurikuler wajib bagi seluruh siswa SDN Karangsegar 03. Kegiatan ini bertujuan untuk membentuk karakter siswa yang tangguh, disiplin, dan memiliki jiwa kepemimpinan.</p>
                <p>Melalui kegiatan pramuka, siswa belajar berbagai keterampilan seperti merajut tali temali, membaca peta, serta keterampilan bertahan hidup di alam. Selain itu, kegiatan ini juga menanamkan nilai-nilai kebersamaan dan gotong royong.</p>
            `;
            break;
        case 'upacara':
            content = `
                <h3>Upacara Bendera</h3>
                <img src="https://placehold.co/500x300/4ecdc4/ffffff?text=Upacara" alt="Upacara">
                <p>Upacara bendera dilaksanakan setiap hari Senin pagi di halaman sekolah dengan khidmat. Kegiatan ini merupakan momentum penting untuk menanamkan rasa cinta tanah air dan penghargaan terhadap para pahlawan.</p>
                <p>Prosesi upacara diisi dengan pembacaan Pancasila, pembacaan Undang-Undang Dasar 1945, serta ceramah kebangsaan dari narasumber yang diundang. Siswa-siswi berpakaian rapi dan mengikuti upacara dengan khidmat sebagai wujud rasa hormat kepada bangsa dan negara.</p>
            `;
            break;
        case 'seni':
            content = `
                <h3>Pentas Seni dan Budaya</h3>
                <img src="https://placehold.co/500x300/ffd166/ffffff?text=Seni+dan+Budaya" alt="Seni">
                <p>Pentas seni dan budaya merupakan kegiatan tahunan yang diselenggarakan oleh SDN Karangsegar 03 untuk menyalurkan bakat dan minat siswa dalam bidang seni dan budaya. Kegiatan ini biasanya dilaksanakan pada bulan November setiap tahunnya.</p>
                <p>Berbagai lomba dan pertunjukan seni seperti menyanyi, menari, teater, melukis, dan seni tradisional ditampilkan dalam ajang ini. Kegiatan ini juga melibatkan orang tua siswa dan masyarakat sekitar sebagai penonton dan pendukung semangat seni anak-anak.</p>
            `;
            break;
    }
    
    detailContainer.innerHTML = content;
    modal.style.display = "block";
    
    // Mencegah scrolling saat modal terbuka
    document.body.style.overflow = "hidden";
    
    // Mengembalikan scrolling saat modal ditutup
    modal.addEventListener('click', function() {
        document.body.style.overflow = "auto";
    });
}