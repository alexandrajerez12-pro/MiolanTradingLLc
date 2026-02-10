document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            
            // Optional: Toggle icon between bars and times (X)
            const icon = menuToggle.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                nav.style.display = 'block'; // Ensure it's visible
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.width = '100%';
                nav.style.background = 'var(--primary-color)';
                nav.style.padding = '1rem';
                nav.style.boxShadow = '0 5px 10px rgba(0,0,0,0.2)';
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                nav.style.display = ''; // Reset to CSS default
            }
        });
    }

    // Product Search Filter
    const searchInput = document.getElementById('searchInput');
    const productGrid = document.getElementById('productGrid');
    const products = productGrid.querySelectorAll('.product-card');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();

            products.forEach(product => {
                const productName = product.getAttribute('data-name').toLowerCase();
                const visible = productName.includes(searchTerm);
                
                if (visible) {
                    product.style.display = 'flex';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    }

    // WhatsApp Direct Order Function
    window.orderProduct = function(productName) {
        const phoneNumber = '14123048096'; // Miolan Trading Phone
        const message = `Hola, me interesa pedir el producto: ${productName}. ¿Está disponible?`;
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    const icon = menuToggle.querySelector('i');
                    if(icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                    nav.style.display = '';
                }

                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
