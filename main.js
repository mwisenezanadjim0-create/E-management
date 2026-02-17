// ECO-BIZ.SYS Interactive Engine

document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Navbar Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '1rem 5%';
            header.style.background = 'rgba(15, 23, 42, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        } else {
            header.style.padding = '1.5rem 5%';
            header.style.background = 'rgba(15, 23, 42, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // 3. Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply reveal to cards and titles
    const revealElements = document.querySelectorAll('.card, .section-title, .benefits-container');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // 4. Custom Alert Logic
    const alertOverlay = document.createElement('div');
    alertOverlay.className = 'custom-alert-overlay';
    alertOverlay.innerHTML = `
        <div class="custom-alert-box">
            <i class="uil uil-check-circle alert-icon"></i>
            <h3 class="alert-title">System Success</h3>
            <p class="alert-message" id="custom-alert-text">Action completed successfully.</p>
        </div>
    `;
    document.body.appendChild(alertOverlay);

    function showCustomAlert(message, callback) {
        document.getElementById('custom-alert-text').textContent = message;
        alertOverlay.classList.add('active');
        setTimeout(() => {
            alertOverlay.classList.remove('active');
            if (callback) callback();
        }, 2200);
    }

    // 5. Form Handling (Login & Signup)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const button = form.querySelector('button');

            button.disabled = true;
            button.innerHTML = '<i class="uil uil-spinner-alt" style="display:inline-block; animation: spin 1s linear infinite;"></i> Processing...';

            const isSignup = form.id === 'signup-form';
            const message = isSignup ? 'System Initialized! Welcome to the E-Economy.' : 'Authorized! Connecting to Economy Cluster...';

            setTimeout(() => {
                showCustomAlert(message, () => {
                    window.location.href = 'dashboard.html';
                });
            }, 1500);
        });
    });
});

// Add Keyframe for Spinner via JS
const style = document.createElement('style');
style.innerHTML = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
