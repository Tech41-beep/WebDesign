// ========================================
// CAMPUS CANTEEN - JavaScript Functions
// ========================================

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeFooter();
    initializeForms();
});

// ========================================
// 1. NAVIGATION - Mobile Menu Toggle
// ========================================
function initializeNavigation() {
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('show');
        });

        // Close menu when a link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('show');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!menuBtn.contains(event.target) && !navLinks.contains(event.target)) {
                navLinks.classList.remove('show');
            }
        });
    }
}

// ========================================
// 2. FOOTER - Display Current Hours
// ========================================
function initializeFooter() {
    const hour = new Date().getHours();
    const openTime = 7;
    const closeTime = 15;
    const isOpen = hour >= openTime && hour < closeTime ? "We are Open ✓" : "We Are Closed";

    const openTimeEl = document.getElementById('openTime');
    const closeTimeEl = document.getElementById('closeTime');
    const isOpenEl = document.getElementById('Isopen');

    if (openTimeEl) openTimeEl.textContent = openTime;
    if (closeTimeEl) closeTimeEl.textContent = closeTime;
    if (isOpenEl) {
        isOpenEl.textContent = isOpen;
        isOpenEl.style.color = hour >= openTime && hour < closeTime ? '#10b981' : '#ef4444';
        isOpenEl.style.fontWeight = 'bold';
    }
}

// ========================================
// 3. MENU FILTERING
// ========================================
function filterMenu(category, button) {
    // Get all menu items
    const items = document.querySelectorAll('.menu-item');
    const buttons = document.querySelectorAll('.category-buttons button');

    // Remove active class from all buttons
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    if (button) {
        button.classList.add('active');
    }

    // Filter and display items
    let visibleCount = 0;
    items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.style.display = 'block';
            // Add fade-in animation
            item.style.opacity = '0';
            setTimeout(() => {
                item.style.transition = 'opacity 0.3s ease';
                item.style.opacity = '1';
            }, 10);
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });

    // Log for debugging
    console.log(`Showing ${visibleCount} items in category: ${category}`);
}

// ========================================
// 4. FORM HANDLING
// ========================================
function initializeForms() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
}

function handleContactFormSubmit(event) {
    event.preventDefault();
    
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    const agree = document.getElementById('agree').checked;

    // Validation
    if (!fullname || !email || !subject || !message) {
        showError('Please fill in all required fields');
        return;
    }

    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }

    if (!agree) {
        showError('Please agree to the terms and conditions');
        return;
    }

    // Show success message
    showSuccess('Your message has been sent successfully! We\'ll respond soon.');
    
    // Reset form
    document.getElementById('contactForm').reset();
    
    // Here you would typically send the data to a server
    console.log({
        fullname,
        email,
        subject,
        message
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccess(message) {
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    
    if (successMessage) {
        successMessage.textContent = '✓ ' + message;
        successMessage.style.display = 'block';
    }
    if (errorMessage) {
        errorMessage.style.display = 'none';
    }

    // Hide success message after 5 seconds
    setTimeout(() => {
        if (successMessage) {
            successMessage.style.display = 'none';
        }
    }, 5000);
}

function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    
    if (errorMessage) {
        errorMessage.textContent = '✗ ' + message;
        errorMessage.style.display = 'block';
    }
    if (successMessage) {
        successMessage.style.display = 'none';
    }

    // Hide error message after 5 seconds
    setTimeout(() => {
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
    }, 5000);
}

// ========================================
// 5. SEARCH FUNCTIONALITY (for shop page)
// ========================================
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const menuItems = document.querySelectorAll('.menu-item');

            menuItems.forEach(item => {
                const title = item.querySelector('h3') ? item.querySelector('h3').textContent.toLowerCase() : '';
                const description = item.querySelector('.description') ? item.querySelector('.description').textContent.toLowerCase() : '';
                
                if (title.includes(searchTerm) || description.includes(searchTerm) || searchTerm === '') {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
}

// Initialize search when page loads
document.addEventListener('DOMContentLoaded', initializeSearch);

// ========================================
// 6. SHOPPING CART FUNCTIONALITY
// ========================================
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
    }

    addItem(name, price, quantity = 1) {
        const existingItem = this.items.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ name, price, quantity });
        }
        
        this.saveCart();
        this.notify(`${name} added to cart!`);
    }

    removeItem(name) {
        this.items = this.items.filter(item => item.name !== name);
        this.saveCart();
    }

    updateQuantity(name, quantity) {
        const item = this.items.find(item => item.name === name);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                this.removeItem(name);
            } else {
                this.saveCart();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    loadCart() {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    clearCart() {
        this.items = [];
        this.saveCart();
    }

    notify(message) {
        console.log(message);
        // You could add a toast notification here
    }
}

// Initialize cart
const cart = new ShoppingCart();

// ========================================
// 7. SMOOTH SCROLL
// ========================================
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ========================================
// 8. ANIMATION ON SCROLL
// ========================================
function animateOnScroll() {
    const elements = document.querySelectorAll('.menu-item, .blog-card, .mission-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', animateOnScroll);

// ========================================
// 9. UTILITY FUNCTIONS
// ========================================

// Format price
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

// Get current time
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString();
}

// Format date
function formatDate(date) {
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// ========================================
// 10. EXPORT FOR EXTERNAL USE
// ========================================
window.canteen = {
    filterMenu,
    cart,
    formatPrice,
    smoothScroll
};