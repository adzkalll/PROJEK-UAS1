document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scroll
    document.querySelectorAll('.nav-links a, .hero-btns a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });

    // 2. Validasi Form & Alert (Poin f)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const inputs = this.querySelectorAll('input');
            const nama = inputs[0].value;
            const email = inputs[1].value;
            const subjek = inputs[2].value;

            if (nama && email) {
                alert(`Halo ${nama}!\n\nPesan Anda dengan subjek "${subjek}" telah terkirim.\nKami akan menghubungi Anda kembali melalui email: ${email}.`);
                this.reset();
            }
        });
    }

    // 3. Log Pengujian Konsol (Poin 4 Prosedur)
    console.log("Website Muhammad Adzkal Adzkia - Aktif");
});