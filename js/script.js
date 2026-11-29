// Envelope opening animation
const envelope = document.getElementById('envelope');
const mainContent = document.getElementById('main-content');
const flowerEffects = document.getElementById('flowerEffects');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Create a petal particle (CSS shape, no emoji)
function createPetalParticle(index, total) {
    const petal = document.createElement('div');
    petal.className = 'petal-particle';

    const petalColors = ['#f472b6', '#f9a8d4', '#ec4899', '#fbcfe8', '#e0b84a'];
    petal.style.setProperty('--petal-color', petalColors[Math.floor(Math.random() * petalColors.length)]);

    const size = Math.random() * 10 + 10;
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';

    const angle = (Math.PI * 2 * index) / total + (Math.random() * 0.3 - 0.15);
    const distance = Math.random() * 220 + 140;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance + 250;

    petal.style.setProperty('--x', x + 'px');
    petal.style.setProperty('--y', y + 'px');
    petal.style.setProperty('--spin', (Math.random() * 360 + 360) + 'deg');
    petal.style.setProperty('--duration', (Math.random() * 1.5 + 2.2) + 's');
    petal.style.setProperty('--delay', (Math.random() * 0.3) + 's');

    return petal;
}

// Create a confetti particle (small rectangle)
function createConfettiParticle(index, total) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-particle';

    const colors = ['#db2777', '#f472b6', '#ca8a04', '#e0b84a', '#be185d', '#fbcfe8'];
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    const size = Math.random() * 6 + 5;
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';

    const angle = (Math.PI * 2 * index) / total + (Math.random() * 0.3 - 0.15);
    const distance = Math.random() * 260 + 180;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance + 220;

    confetti.style.setProperty('--x', x + 'px');
    confetti.style.setProperty('--y', y + 'px');
    confetti.style.setProperty('--spin', (Math.random() * 360 + 180) + 'deg');
    confetti.style.setProperty('--duration', (Math.random() * 1.3 + 1.8) + 's');
    confetti.style.setProperty('--delay', (Math.random() * 0.3) + 's');

    return confetti;
}

// Trigger particle burst effect
function triggerFlowerEffect() {
    if (prefersReducedMotion) return;

    flowerEffects.innerHTML = '';

    const petalCount = 24;
    const confettiCount = 40;

    for (let i = 0; i < petalCount; i++) {
        flowerEffects.appendChild(createPetalParticle(i, petalCount));
    }

    for (let i = 0; i < confettiCount; i++) {
        flowerEffects.appendChild(createConfettiParticle(i, confettiCount));
    }

    setTimeout(() => {
        flowerEffects.innerHTML = '';
    }, 4000);
}

envelope.addEventListener('click', () => {
    envelope.classList.add('opened');
    triggerFlowerEffect();

    requestAnimationFrame(() => {
        setTimeout(() => {
            envelope.classList.add('hidden');
            mainContent.classList.remove('hidden');

            requestAnimationFrame(() => {
                setTimeout(() => {
                    mainContent.classList.add('visible');
                }, 100);
            });
        }, 1000);
    });
});

// Image placeholder click handler - allows users to paste images
document.querySelectorAll('.image-placeholder').forEach(placeholder => {
    placeholder.addEventListener('click', function() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';

        input.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    placeholder.style.backgroundImage = `url(${event.target.result})`;
                    placeholder.style.backgroundSize = 'cover';
                    placeholder.style.backgroundPosition = 'center';
                    placeholder.innerHTML = '';
                };
                reader.readAsDataURL(file);
            }
        };

        input.click();
    });

    placeholder.addEventListener('paste', function(e) {
        e.preventDefault();
        const items = e.clipboardData.items;

        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf('image') !== -1) {
                const blob = items[i].getAsFile();
                const reader = new FileReader();

                reader.onload = function(event) {
                    placeholder.style.backgroundImage = `url(${event.target.result})`;
                    placeholder.style.backgroundSize = 'cover';
                    placeholder.style.backgroundPosition = 'center';
                    placeholder.innerHTML = '';
                };

                reader.readAsDataURL(blob);
                break;
            }
        }
    });

    placeholder.setAttribute('tabindex', '0');
    placeholder.style.outline = 'none';
});

// Smooth scroll for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Fade-in animation on scroll with IntersectionObserver
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.family-card, .gallery-item, .invitation-card, .couple-item').forEach(el => {
    el.classList.add('fade-in-up');
    observer.observe(el);
});

// Image Modal/Popup functionality
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.querySelector('.modal-caption');
const closeBtn = document.querySelector('.modal-close');

document.querySelectorAll('.clickable-image').forEach(img => {
    img.addEventListener('click', function() {
        const imageSrc = this.getAttribute('data-src') || this.getAttribute('src');
        const imageAlt = this.getAttribute('alt') || '';

        requestAnimationFrame(() => {
            modal.classList.add('show');
            modalImg.src = imageSrc;
            modalImg.alt = imageAlt;
            modalCaption.textContent = imageAlt;

            document.body.style.overflow = 'hidden';
        });
    });
});

closeBtn.addEventListener('click', closeModal);
closeBtn.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeModal();
    }
});

modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

function closeModal() {
    requestAnimationFrame(() => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            if (!modal.classList.contains('show')) {
                modalImg.src = '';
            }
        }, 300);
    });
}

// Album Cover Click Handler
const albumCover = document.getElementById('albumCover');
const galleryGrid = document.getElementById('galleryGrid');
const closeAlbumBtn = document.getElementById('closeAlbumBtn');

if (albumCover && galleryGrid && closeAlbumBtn) {
    albumCover.addEventListener('click', function() {
        albumCover.style.display = 'none';
        closeAlbumBtn.classList.remove('hidden');

        requestAnimationFrame(() => {
            galleryGrid.classList.remove('hidden');
            galleryGrid.classList.add('visible');
            galleryGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    closeAlbumBtn.addEventListener('click', function() {
        galleryGrid.classList.remove('visible');
        galleryGrid.classList.add('hidden');
        closeAlbumBtn.classList.add('hidden');

        requestAnimationFrame(() => {
            albumCover.style.display = 'block';
            albumCover.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });
}

// Countdown Timer / Anniversary counter
const WEDDING_DATE = new Date('2025-11-29T00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = WEDDING_DATE - now;

    const countdownHeading = document.getElementById('countdownHeading');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const daysLabel = daysEl.nextElementSibling;
    const hoursLabel = hoursEl.nextElementSibling;
    const minutesLabel = minutesEl.nextElementSibling;
    const secondsLabel = secondsEl.nextElementSibling;

    if (distance < 0) {
        // Wedding day has passed — show elapsed time as an anniversary counter
        const elapsed = Math.abs(distance);
        const years = Math.floor(elapsed / (1000 * 60 * 60 * 24 * 365));
        const days = Math.floor((elapsed % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24));
        const hours = Math.floor((elapsed % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((elapsed % (1000 * 60 * 60)) / (1000 * 60));

        if (countdownHeading) countdownHeading.textContent = 'Đã kết hôn được';
        daysEl.textContent = String(years);
        daysLabel.textContent = years === 1 ? 'Năm' : 'Năm';
        hoursEl.textContent = String(days).padStart(2, '0');
        hoursLabel.textContent = 'Ngày';
        minutesEl.textContent = String(hours).padStart(2, '0');
        minutesLabel.textContent = 'Giờ';
        secondsEl.textContent = String(minutes).padStart(2, '0');
        secondsLabel.textContent = 'Phút';
        return;
    }

    if (countdownHeading) countdownHeading.textContent = 'Đếm ngược ngày cưới';
    daysLabel.textContent = 'Ngày';
    hoursLabel.textContent = 'Giờ';
    minutesLabel.textContent = 'Phút';
    secondsLabel.textContent = 'Giây';

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
}

if (document.getElementById('countdown')) {
    updateCountdown();
    setInterval(updateCountdown, WEDDING_DATE < Date.now() ? 60000 : 1000);
}
