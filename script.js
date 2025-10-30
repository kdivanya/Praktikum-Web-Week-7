document.addEventListener('DOMContentLoaded', function() {
    
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    function switchPage(pageName) {
        pages.forEach(function(page) {
            page.classList.remove('active');
        });
        
        const targetPage = document.getElementById(pageName + 'Page');
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        navLinks.forEach(function(link) {
            link.classList.remove('active');
        });
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const pageName = this.getAttribute('data-page');
            const href = this.getAttribute('href');
            
            if (pageName && !href.startsWith('#')) {
                e.preventDefault();
                switchPage(pageName);
                this.classList.add('active');
            }
            else if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                switchPage('home');
                
                setTimeout(function() {
                    const targetSection = document.querySelector(href);
                    if (targetSection) {
                        targetSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }, 100);
            }
        });
    });
    
    const watchBtn = document.getElementById('watchBtn');
    if (watchBtn) {
        watchBtn.addEventListener('click', function() {
            alert('🏐 Let\'s watch Haikyuu!! Get ready for an exciting volleyball journey!');
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (name === '' || email === '' || message === '') {
                alert('❌ Semua field harus diisi!');
                return;
            }
            
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert('❌ Format email tidak valid!');
                return;
            }
            
            alert('✅ Terima kasih ' + name + '! Pesan Anda telah terkirim.\n\nKami akan menghubungi Anda di ' + email);
            
            contactForm.reset();
        });
    }

    const rating = document.querySelector('.rating-score');
    if (rating) {
        rating.addEventListener('mouseenter', function() {
            this.style.background = '#ff6b35';
            this.style.color = '#fff';
            this.style.transform = 'scale(1.1) rotate(5deg)';
            this.style.transition = 'all 0.3s ease';
        });
        
        rating.addEventListener('mouseleave', function() {
            this.style.background = '#ffd700';
            this.style.color = '#000';
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('imageModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const closeModalBtn = document.getElementById('closeModal');
    const closeModalButton = document.getElementById('closeModalBtn');

    function openModal(title, description) {
        modalTitle.textContent = title;
        modalDesc.textContent = description;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    galleryItems.forEach(function(item) {
        item.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            const desc = this.getAttribute('data-desc');
            openModal(title, desc);
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (closeModalButton) {
        closeModalButton.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    galleryItems.forEach(function(item, index) {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        
        setTimeout(function() {
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });

    galleryItems.forEach(function(item) {
        const title = item.querySelector('.gallery-item-title');
        const icon = item.querySelector('.gallery-item-icon');
        
        item.addEventListener('mouseenter', function() {
            if (title) {
                title.style.textShadow = '2px 2px 8px rgba(0, 0, 0, 0.5)';
                title.style.letterSpacing = '2px';
            }
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (title) {
                title.style.textShadow = 'none';
                title.style.letterSpacing = 'normal';
            }
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    navLinks.forEach(function(link) {
        link.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });

});