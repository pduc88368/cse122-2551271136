/* ==========================================
   MAIN.JS - Core Functionality
   ========================================== */

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navMobile.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('.nav-link-mobile');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMobile.classList.remove('active');
        });
    });

    // Smooth scroll behavior for navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Handle "Khám phá bảng tuần hoàn" button
    const explorePeriodicBtn = document.getElementById('explorePeriodicBtn');
    if (explorePeriodicBtn) {
        explorePeriodicBtn.addEventListener('click', function() {
            const periodicSection = document.getElementById('periodic');
            if (periodicSection) {
                periodicSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Handle "Bắt đầu học tập" button
    const learnButtons = document.querySelectorAll('.hero-buttons .btn-secondary');
    if (learnButtons.length > 0) {
        learnButtons[0].addEventListener('click', function() {
            const knowledgeSection = document.getElementById('knowledge');
            if (knowledgeSection) {
                knowledgeSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Handle quiz buttons
    const quizButtons = document.querySelectorAll('.quiz-card .btn-secondary');
    quizButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Chức năng bài tập sẽ được phát triển thêm. Vui lòng quay lại sau!');
        });
    });

    // Handle auth buttons
    const loginBtn = document.querySelectorAll('.btn-login');
    const signupBtn = document.querySelectorAll('.btn-signup');

    loginBtn.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Chức năng đăng nhập sẽ được phát triển. Vui lòng quay lại sau!');
        });
    });

    signupBtn.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Chức năng đăng ký sẽ được phát triển. Vui lòng quay lại sau!');
        });
    });

    // Handle feature card links
    const featureLinks = document.querySelectorAll('.feature-link');
    featureLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Learning cards click handler
    const learningCards = document.querySelectorAll('.learning-card');
    learningCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            console.log('Learning topic clicked:', title);
            // This can be extended to navigate to a detailed page
        });
    });
});

// Smooth scroll on page load if URL has hash
window.addEventListener('load', function() {
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    }
});

// Add scroll event listener for navbar effects
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
    }
});
