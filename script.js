// Load configuration
const config = loadConfig();

// Current filter state
let currentCategory = 'all';
let currentSearchTerm = '';

// Initialize WhatsApp links
function initWhatsApp() {
    const whatsappNumber = config.whatsappNumber;
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    
    document.getElementById('whatsapp-btn').href = whatsappUrl;
    document.getElementById('contact-whatsapp').href = whatsappUrl;
}

// Load category filters
function loadCategoryFilters() {
    const categoryFilters = document.getElementById('categoryFilters');
    const allButton = categoryFilters.querySelector('.category-btn');
    
    // Add category buttons
    config.categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.textContent = category;
        button.onclick = () => filterCategory(category.toLowerCase());
        categoryFilters.appendChild(button);
    });
}

// Filter by category
function filterCategory(category) {
    currentCategory = category;
    
    // Update active button
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if ((category === 'all' && btn.textContent === 'All Items') || 
            btn.textContent.toLowerCase() === category) {
            btn.classList.add('active');
        }
    });
    
    loadProducts();
}

// Search products
function searchProducts() {
    currentSearchTerm = document.getElementById('searchInput').value.toLowerCase();
    loadProducts();
}

// Load products into gallery with filtering
function loadProducts() {
    const galleryGrid = document.getElementById('galleryGrid');
    const noResults = document.getElementById('noResults');
    const searchResults = document.getElementById('searchResults');
    
    galleryGrid.innerHTML = '';
    
    // Filter products
    let filteredProducts = config.products;
    
    // Filter by category
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => 
            p.category.toLowerCase() === currentCategory
        );
    }
    
    // Filter by search term
    if (currentSearchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(currentSearchTerm) ||
            p.description.toLowerCase().includes(currentSearchTerm) ||
            p.category.toLowerCase().includes(currentSearchTerm)
        );
    }
    
    // Show results count
    if (currentSearchTerm || currentCategory !== 'all') {
        searchResults.textContent = `Showing ${filteredProducts.length} item${filteredProducts.length !== 1 ? 's' : ''}`;
    } else {
        searchResults.textContent = '';
    }
    
    // Display products or no results message
    if (filteredProducts.length === 0) {
        noResults.style.display = 'block';
        galleryGrid.style.display = 'none';
    } else {
        noResults.style.display = 'none';
        galleryGrid.style.display = 'grid';
        
        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="customize-badge" onclick="event.stopPropagation(); openCustomize(${product.id})" title="Customize">
                    <i class="fas fa-palette"></i>
                </div>
                <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=400'">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description.substring(0, 100)}...</p>
                    <span class="product-price">${product.price}</span>
                </div>
            `;
            
            productCard.addEventListener('click', () => openProductModal(product));
            galleryGrid.appendChild(productCard);
        });
    }
}

// Open product modal
let currentProduct = null;

function openProductModal(product) {
    currentProduct = product;
    const modal = document.getElementById('productModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalPrice = document.getElementById('modalPrice');
    
    modalImage.src = product.image;
    modalImage.onerror = function() {
        this.src = 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=600';
    };
    modalTitle.textContent = product.name;
    modalDescription.textContent = product.description;
    modalPrice.textContent = product.price;
    
    // Set up WhatsApp inquiry button
    const whatsappInquiry = document.getElementById('whatsappInquiry');
    const message = `Hi! I'm interested in the ${product.name} (${product.price}). Can you provide more details?`;
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
    whatsappInquiry.onclick = () => window.open(whatsappUrl, '_blank');
    
    // Set up Customize button
    const customizeBtn = document.getElementById('customizeProduct');
    customizeBtn.onclick = () => {
        modal.style.display = 'none';
        openCustomize(product.id);
    };
    
    modal.style.display = 'block';
}

// Customization functionality
let selectedColor = null;
let selectedSize = null;

function openCustomize(productId) {
    const product = config.products.find(p => p.id === productId);
    if (!product) return;
    
    currentProduct = product;
    
    const modal = document.getElementById('customizeModal');
    document.getElementById('customizeImage').src = product.image;
    document.getElementById('customizeName').textContent = product.name;
    document.getElementById('customizePrice').textContent = product.price;
    
    // Load colors
    loadColorOptions();
    
    // Load sizes
    loadSizeOptions();
    
    // Reset selections
    selectedColor = config.availableColors.find(c => c.default) || config.availableColors[0];
    selectedSize = config.availableSizes.find(s => s.default) || config.availableSizes[1];
    
    updateCustomizationSummary();
    
    modal.style.display = 'block';
}

function loadColorOptions() {
    const colorOptions = document.getElementById('colorOptions');
    colorOptions.innerHTML = '';
    
    config.availableColors.forEach(color => {
        const colorBtn = document.createElement('div');
        colorBtn.className = 'color-option';
        if (color.default) colorBtn.classList.add('selected');
        colorBtn.innerHTML = `
            <div class="color-swatch" style="background: ${color.hex}"></div>
            <span>${color.name}</span>
        `;
        colorBtn.onclick = () => selectColor(color, colorBtn);
        colorOptions.appendChild(colorBtn);
    });
}

function loadSizeOptions() {
    const sizeOptions = document.getElementById('sizeOptions');
    sizeOptions.innerHTML = '';
    
    config.availableSizes.forEach(size => {
        const sizeBtn = document.createElement('div');
        sizeBtn.className = 'size-option';
        if (size.default) sizeBtn.classList.add('selected');
        sizeBtn.innerHTML = `
            <div class="size-label">${size.name}</div>
            <div class="size-diameter">${size.diameter}</div>
        `;
        sizeBtn.onclick = () => selectSize(size, sizeBtn);
        sizeOptions.appendChild(sizeBtn);
    });
}

function selectColor(color, element) {
    selectedColor = color;
    document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    updateCustomizationSummary();
}

function selectSize(size, element) {
    selectedSize = size;
    document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    updateCustomizationSummary();
}

function updateCustomizationSummary() {
    document.getElementById('selectedColor').textContent = selectedColor ? selectedColor.name : '-';
    document.getElementById('selectedSize').textContent = selectedSize ? `${selectedSize.name} (${selectedSize.diameter})` : '-';
}

function closeCustomize() {
    document.getElementById('customizeModal').style.display = 'none';
}

function proceedWithCustomization() {
    if (!selectedColor || !selectedSize) {
        alert('Please select both color and size');
        return;
    }
    
    const message = `Hi! I'd like to order a customized ${currentProduct.name}:\n\n` +
                   `Color: ${selectedColor.name}\n` +
                   `Size: ${selectedSize.name} (${selectedSize.diameter})\n` +
                   `Base Price: ${currentProduct.price}\n\n` +
                   `Please let me know the final price and delivery time.`;
    
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    closeCustomize();
}

// Close modal
const modal = document.getElementById('productModal');
const closeBtn = document.querySelector('.close');

closeBtn.onclick = function() {
    modal.style.display = 'none';
};

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

// Razorpay Payment Integration
function initiatePayment(product) {
    // Remove ₹ and commas, convert to paise (multiply by 100)
    const priceString = product.price.replace(/[₹,]/g, '');
    const amount = parseInt(priceString) * 100;
    
    if (!config.razorpayKeyId || config.razorpayKeyId === "YOUR_RAZORPAY_KEY_ID") {
        alert('Payment gateway is being set up. Please contact us via WhatsApp to complete your purchase.');
        const message = `Hi! I would like to purchase the ${product.name} (${product.price})`;
        const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        return;
    }
    
    const options = {
        key: config.razorpayKeyId,
        amount: amount,
        currency: 'INR',
        name: 'Vaarana Origins',
        description: product.name,
        image: 'https://via.placeholder.com/150?text=VO',
        handler: function (response) {
            alert('Payment successful! Payment ID: ' + response.razorpay_payment_id);
            // Send confirmation via WhatsApp
            const message = `Payment successful for ${product.name}. Payment ID: ${response.razorpay_payment_id}`;
            const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        },
        prefill: {
            name: '',
            email: '',
            contact: ''
        },
        theme: {
            color: '#8B4513'
        }
    };
    
    const rzp = new Razorpay(options);
    rzp.on('payment.failed', function (response) {
        alert('Payment failed: ' + response.error.description);
    });
    rzp.open();
}

// Smooth scrolling for navigation links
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

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initWhatsApp();
    loadCategoryFilters();
    loadProducts();
});

// Reload products when returning from admin panel
window.addEventListener('storage', function(e) {
    if (e.key === 'siteConfig') {
        location.reload();
    }
});
