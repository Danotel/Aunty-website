// script.js
// Sample gallery images
const galleryImages = [
    "https://i.postimg.cc/63sQwHX0/images-(6).jpg",
    "https://i.postimg.cc/d1BcXntZ/images-(5).jpg",
    "https://i.postimg.cc/8CLSdN2X/images-(4).jpg",
    "https://i.postimg.cc/mgzRDQVn/images-(3).jpg",
    "https://i.postimg.cc/7P9qQPfc/images-(2).jpg"
];

// Initialize gallery
function initGallery() {
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = '';
    
    galleryImages.forEach((src, index) => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `<img src="${src}" alt="Memory ${index + 1}">`;
        div.onclick = () => showLightbox(src);
        grid.appendChild(div);
    });
}

// Lightbox
let currentLightbox = null;

function showLightbox(src) {
    let lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <img src="${src}">
            <button onclick="closeLightbox()" style="position:absolute;top:30px;right:30px;background:none;border:none;color:white;font-size:2rem;cursor:pointer;">×</button>
        `;
        document.body.appendChild(lightbox);
    } else {
        lightbox.querySelector('img').src = src;
    }
    lightbox.style.display = 'flex';
}

function closeLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (lightbox) lightbox.style.display = 'none';
}

// Tributes
let tributes = JSON.parse(localStorage.getItem('memorialTributes')) || [];

function renderTributes() {
    const container = document.getElementById('tributes-display');
    container.innerHTML = '';
    
    tributes.slice().reverse().forEach((tribute, index) => {
        const card = document.createElement('div');
        card.className = 'tribute-card';
        card.innerHTML = `
            <div class="tribute-header">
                <strong>${tribute.name}</strong>
                <span>${tribute.relationship}</span>
            </div>
            <p>${tribute.message}</p>
            <small>${new Date(tribute.date).toLocaleDateString()}</small>
        `;
        container.appendChild(card);
    });
}

document.getElementById('tribute-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('tribute-name').value;
    const relationship = document.getElementById('tribute-relationship').value;
    const message = document.getElementById('tribute-message').value;
    
    if (!name || !relationship || !message) return;
    
    tributes.push({
        name,
        relationship,
        message,
        date: new Date().toISOString()
    });
    
    localStorage.setItem('memorialTributes', JSON.stringify(tributes));
    renderTributes();
    
    // Reset form
    this.reset();
    
    // Success message
    const success = document.createElement('div');
    success.style.cssText = 'background:#d4edda;color:#155724;padding:15px;border-radius:12px;margin-top:20px;text-align:center;';
    success.textContent = 'Thank you. Your tribute has been shared with love ❤️';
    this.appendChild(success);
    
    setTimeout(() => success.remove(), 4000);
});

// Admin
function showAdmin() {
    document.getElementById('admin-modal').style.display = 'flex';
}

function closeAdminModal() {
    document.getElementById('admin-modal').style.display = 'none';
    document.getElementById('admin-dashboard').classList.add('hidden');
}

function loginAdmin() {
    const pass = document.getElementById('admin-password').value;
    if (pass === "memorial2026") { // Change this password
        document.getElementById('admin-dashboard').classList.remove('hidden');
        renderAdminTributes();
    } else {
        alert("Incorrect password");
    }
}

function renderAdminTributes() {
    const container = document.getElementById('admin-tributes-list');
    container.innerHTML = '';
    
    tributes.forEach((t, i) => {
        const div = document.createElement('div');
        div.style.cssText = 'padding:15px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center;';
        div.innerHTML = `
            <div>
                <strong>${t.name}</strong> - ${t.relationship}
                <p style="margin:5px 0;font-size:0.9rem;">${t.message.substring(0, 80)}...</p>
            </div>
            <button onclick="deleteTribute(${i})" style="background:#e74c3c;color:white;border:none;padding:8px 12px;border-radius:6px;cursor:pointer;">Delete</button>
        `;
        container.appendChild(div);
    });
}

function deleteTribute(index) {
    if (confirm("Delete this tribute?")) {
        tributes.splice(index, 1);
        localStorage.setItem('memorialTributes', JSON.stringify(tributes));
        renderTributes();
        renderAdminTributes();
    }
}

function clearAllTributes() {
    if (confirm("Delete ALL tributes permanently?")) {
        tributes = [];
        localStorage.setItem('memorialTributes', JSON.stringify(tributes));
        renderTributes();
        renderAdminTributes();
    }
}

// Mobile menu
document.getElementById('hamburger').addEventListener('click', () => {
    const links = document.getElementById('nav-links');
    links.classList.toggle('active');
});

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Close mobile menu
        document.getElementById('nav-links').classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Keyboard ESC for lightbox
document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") {
        const lb = document.querySelector('.lightbox');
        if (lb) lb.style.display = 'none';
    }
});

// Initialize everything
function initializeWebsite() {
    initGallery();
    renderTributes();
    
    // Add keyboard shortcut for admin (Ctrl + Shift + A)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
            showAdmin();
        }
    });
    
    console.log('%cMemorial website loaded successfully ❤️', 'color:#8b5a2b;font-size:14px;font-family:monospace');
}

// Load the site
window.onload = initializeWebsite;