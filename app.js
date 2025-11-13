// Course Data
const courses = [
    {
        id: 1,
        title: "Full Stack Web Development",
        category: "web",
        description: "Master HTML, CSS, JavaScript, React, Node.js and build complete web applications",
        duration: "6 months",
        level: "Beginner",
        price: "$499",
        icon: "fa-code"
    },
    {
        id: 2,
        title: "Python Programming Masterclass",
        category: "programming",
        description: "Learn Python from basics to advanced including OOP, data structures, and algorithms",
        duration: "4 months",
        level: "Beginner",
        price: "$399",
        icon: "fa-python"
    },
    {
        id: 3,
        title: "Data Science & Machine Learning",
        category: "data",
        description: "Dive into data analysis, visualization, ML algorithms with Python and TensorFlow",
        duration: "8 months",
        level: "Intermediate",
        price: "$699",
        icon: "fa-chart-line"
    },
    {
        id: 4,
        title: "UI/UX Design Complete Course",
        category: "design",
        description: "Master user interface and experience design with Figma, Adobe XD, and design principles",
        duration: "5 months",
        level: "Beginner",
        price: "$449",
        icon: "fa-palette"
    },
    {
        id: 5,
        title: "JavaScript Advanced Concepts",
        category: "web",
        description: "Deep dive into ES6+, async programming, closures, and modern JavaScript patterns",
        duration: "3 months",
        level: "Advanced",
        price: "$349",
        icon: "fa-js"
    },
    {
        id: 6,
        title: "Java Programming Complete",
        category: "programming",
        description: "Learn Java fundamentals, OOP, Spring Boot, and enterprise application development",
        duration: "6 months",
        level: "Beginner",
        price: "$499",
        icon: "fa-java"
    },
    {
        id: 7,
        title: "Data Analytics with SQL",
        category: "data",
        description: "Master SQL queries, database design, and data analysis for business intelligence",
        duration: "3 months",
        level: "Beginner",
        price: "$299",
        icon: "fa-database"
    },
    {
        id: 8,
        title: "Mobile App Design",
        category: "design",
        description: "Create stunning mobile app interfaces with modern design tools and principles",
        duration: "4 months",
        level: "Intermediate",
        price: "$399",
        icon: "fa-mobile-alt"
    },
    {
        id: 9,
        title: "React & Redux Bootcamp",
        category: "web",
        description: "Build modern web apps with React, Redux, Hooks, and best practices",
        duration: "4 months",
        level: "Intermediate",
        price: "$449",
        icon: "fa-react"
    },
    {
        id: 10,
        title: "C++ Programming Fundamentals",
        category: "programming",
        description: "Learn C++ from scratch including memory management, STL, and algorithms",
        duration: "5 months",
        level: "Beginner",
        price: "$399",
        icon: "fa-code"
    },
    {
        id: 11,
        title: "Big Data & Hadoop",
        category: "data",
        description: "Master big data technologies including Hadoop, Spark, and distributed computing",
        duration: "6 months",
        level: "Advanced",
        price: "$599",
        icon: "fa-server"
    },
    {
        id: 12,
        title: "Graphic Design Essentials",
        category: "design",
        description: "Learn Adobe Photoshop, Illustrator, and create professional graphics",
        duration: "4 months",
        level: "Beginner",
        price: "$349",
        icon: "fa-paint-brush"
    }
];

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Render Courses
function renderCourses(filter = 'all') {
    const coursesGrid = document.getElementById('coursesGrid');
    const filteredCourses = filter === 'all' 
        ? courses 
        : courses.filter(course => course.category === filter);
    
    coursesGrid.innerHTML = filteredCourses.map(course => `
        <div class="course-card" data-category="${course.category}">
            <div class="course-image">
                <i class="fas ${course.icon}"></i>
            </div>
            <div class="course-content">
                <span class="course-category">${getCategoryName(course.category)}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <div>
                        <div class="course-duration">
                            <i class="fas fa-clock"></i>
                            <span>${course.duration}</span>
                        </div>
                        <div class="course-level">
                            <i class="fas fa-signal"></i>
                            <span>${course.level}</span>
                        </div>
                    </div>
                    <div class="course-price">${course.price}</div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add animation to cards
    const cards = document.querySelectorAll('.course-card');
    cards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s backwards`;
    });
}

// Get Category Display Name
function getCategoryName(category) {
    const categories = {
        'web': 'Web Development',
        'programming': 'Programming',
        'data': 'Data Science',
        'design': 'Design'
    };
    return categories[category] || category;
}

// Course Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        // Filter courses
        const filter = button.getAttribute('data-filter');
        renderCourses(filter);
    });
});

// Contact Form Validation and Submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const course = document.getElementById('course').value;
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !email || !course || !message) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Thank you! Your message has been sent successfully. We will contact you soon.', 'success');
    contactForm.reset();
});

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show Notification
function showNotification(message, type) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (!email || !isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    showNotification('Thank you for subscribing to our newsletter!', 'success');
    emailInput.value = '';
});

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .testimonial-card, .info-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// Initialize courses on page load
window.addEventListener('load', () => {
    renderCourses('all');
});

// Add active state to navigation based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});
