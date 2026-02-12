// Grand Plaza Hotel - JavaScript Functions

// Navigate to Different Pages - FIXED (Must be defined before DOMContentLoaded)
function navigateTo(page) {
    console.log('Navigating to:', page); // Debug log
    window.location.href = page;
}

// Display Current Year in Footer
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// Read More Toggle Function for About Page
function toggleReadMore() {
    const moreText = document.getElementById('moreText');
    const btnText = document.getElementById('readMoreBtn');
    
    if (moreText && btnText) {
        if (moreText.style.display === 'none' || moreText.style.display === '') {
            moreText.style.display = 'block';
            btnText.textContent = 'Read Less';
        } else {
            moreText.style.display = 'none';
            btnText.textContent = 'Read More';
        }
    }
}

// Form Validation (Optional Enhancement)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            // Basic validation
            const password = document.getElementById('password');
            if (password && password.value.length < 6) {
                event.preventDefault();
                alert('Password must be at least 6 characters long.');
                return false;
            }
            
            // Form is valid, allow submission
            console.log('Form submitted successfully');
        });
    }
});

// Smooth Scroll for Internal Links (Optional Enhancement)
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add active class to current page navigation
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});
