// Load configuration
let config = loadConfig();

// Password Protection
const ADMIN_PASSWORD = "admin123"; // Change this to your desired password

function checkPassword() {
    const input = document.getElementById('adminPassword').value;
    const errorMsg = document.getElementById('errorMsg');
    
    if (input === ADMIN_PASSWORD) {
        // Correct password
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminContent').style.display = 'block';
        
        // Store login session
        sessionStorage.setItem('adminLoggedIn', 'true');
        
        // Initialize admin panel
        loadSettings();
        loadProductsList();
    } else {
        // Wrong password
        errorMsg.textContent = 'Incorrect password. Please try again.';
        document.getElementById('adminPassword').value = '';
        document.getElementById('adminPassword').focus();
    }
}

// Check if already logged in
function checkLoginStatus() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    
    if (isLoggedIn === 'true') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminContent').style.display = 'block';
        loadSettings();
        loadProductsList();
    } else {
        document.getElementById('adminPassword').focus();
    }
}

// Logout function
function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    location.reload();
}

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
});

// Handle image upload
let uploadedImageData = null;

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        uploadedImageData = {
            name: file.name,
            data: e.target.result
        };
        
        // Show preview
        const preview = document.getElementById('imagePreview');
        preview.className = 'image-preview show';
        preview.innerHTML = `
            <img src="${e.target.result}" alt="Preview">
            <div class="preview-info">
                <p><strong>File:</strong> ${file.name}</p>
                <p><strong>Size:</strong> ${(file.size / 1024).toFixed(2)} KB</p>
                <p>✓ Image ready to be saved with product</p>
            </div>
        `;
        
        // Auto-fill image path
        const imagePath = `images/${file.name.replace(/\s+/g, '_')}`;
        document.getElementById('productImage').value = imagePath;
        
        showToast('Image loaded! It will be saved when you save the product.', 'success');
    };
    reader.readAsDataURL(file);
}

// Category Management
function showAddCategoryForm() {
    document.getElementById('categoryForm').style.display = 'block';
    document.getElementById('categoryName').value = '';
    document.getElementById('categoryName').focus();
}

function cancelCategoryForm() {
    document.getElementById('categoryForm').style.display = 'none';
}

function saveCategory() {
    const name = document.getElementById('categoryName').value.trim();
    
    if (!name) {
        showToast('Please enter a category name', 'error');
        return;
    }
    
    if (config.categories.includes(name)) {
        showToast('Category already exists', 'error');
        return;
    }
    
    config.categories.push(name);
    saveConfig();
    loadCategoriesList();
    cancelCategoryForm();
    showToast('Category added successfully!', 'success');
}

function deleteCategory(category) {
    if (!confirm(`Are you sure you want to delete the "${category}" category?`)) {
        return;
    }
    
    // Check if any products use this category
    const productsInCategory = config.products.filter(p => p.category === category);
    if (productsInCategory.length > 0) {
        if (!confirm(`${productsInCategory.length} product(s) use this category. Delete anyway? (Products will keep the category name)`)) {
            return;
        }
    }
    
    config.categories = config.categories.filter(c => c !== category);
    saveConfig();
    loadCategoriesList();
    showToast('Category deleted successfully!', 'success');
}

function loadCategoriesList() {
    const categoriesList = document.getElementById('categoriesList');
    categoriesList.innerHTML = '';
    
    if (config.categories.length === 0) {
        categoriesList.innerHTML = '<p style="text-align: center; color: var(--gray); padding: 1rem;">No categories yet. Click "Add Category" to create one.</p>';
        return;
    }
    
    config.categories.forEach(category => {
        const tag = document.createElement('div');
        tag.className = 'category-tag';
        tag.innerHTML = `
            <span><i class="fas fa-tag"></i> ${category}</span>
            <button onclick="deleteCategory('${category}')" title="Delete category">
                <i class="fas fa-times"></i>
            </button>
        `;
        categoriesList.appendChild(tag);
    });
}

// Load current settings
function loadSettings() {
    document.getElementById('whatsappNumber').value = config.whatsappNumber;
    document.getElementById('instagramUrl').value = config.instagramUrl;
    document.getElementById('razorpayKey').value = config.razorpayKeyId;
    loadCategoriesList();
}

// Update WhatsApp number
function updateWhatsApp() {
    const number = document.getElementById('whatsappNumber').value;
    if (number.trim() === '') {
        showToast('Please enter a WhatsApp number', 'error');
        return;
    }
    
    config.whatsappNumber = number.trim();
    saveConfig();
    showToast('WhatsApp number updated successfully!', 'success');
}

// Update Instagram URL
function updateInstagram() {
    const url = document.getElementById('instagramUrl').value;
    if (url.trim() === '') {
        showToast('Please enter an Instagram URL', 'error');
        return;
    }
    
    config.instagramUrl = url.trim();
    saveConfig();
    showToast('Instagram URL updated successfully!', 'success');
}

// Update Razorpay Key
function updateRazorpay() {
    const key = document.getElementById('razorpayKey').value;
    if (key.trim() === '') {
        showToast('Please enter a Razorpay key', 'error');
        return;
    }
    
    config.razorpayKeyId = key.trim();
    saveConfig();
    showToast('Razorpay key updated successfully!', 'success');
}

// Show add product form
function showAddProductForm() {
    document.getElementById('productForm').style.display = 'block';
    document.getElementById('formTitle').textContent = 'Add New Product';
    document.getElementById('productId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('productDescription').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productCategory').value = config.categories[0] || 'Tables';
    document.getElementById('productImage').value = '';
    document.getElementById('productImageFile').value = '';
    document.getElementById('imagePreview').className = 'image-preview';
    document.getElementById('imagePreview').innerHTML = '';
    uploadedImageData = null;
    
    // Populate category dropdown
    populateCategoryDropdown();
    
    // Scroll to form
    document.getElementById('productForm').scrollIntoView({ behavior: 'smooth' });
}

// Populate category dropdown
function populateCategoryDropdown() {
    const categorySelect = document.getElementById('productCategory');
    categorySelect.innerHTML = '';
    
    config.categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });
}

// Cancel product form
function cancelProductForm() {
    document.getElementById('productForm').style.display = 'none';
}

// Save product (add or edit)
function saveProduct() {
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value.trim();
    const description = document.getElementById('productDescription').value.trim();
    const price = document.getElementById('productPrice').value.trim();
    const category = document.getElementById('productCategory').value;
    const image = document.getElementById('productImage').value.trim();
    
    // Validation
    if (!name || !description || !price || !image) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    const product = {
        id: id ? parseInt(id) : Date.now(),
        name: name,
        description: description,
        price: price,
        category: category,
        image: image
    };
    
    // If image was uploaded, store it (in real scenario, this would upload to server)
    if (uploadedImageData) {
        showToast('Image uploaded! Remember to save the image file to your images folder.', 'warning');
        
        // Create download link for the image
        const link = document.createElement('a');
        link.href = uploadedImageData.data;
        link.download = uploadedImageData.name;
        showToast(`Click here to download ${uploadedImageData.name} and save it to your images folder`, 'warning');
    }
    
    if (id) {
        // Edit existing product
        const index = config.products.findIndex(p => p.id == id);
        if (index !== -1) {
            config.products[index] = product;
            showToast('Product updated successfully!', 'success');
        }
    } else {
        // Add new product
        config.products.push(product);
        showToast('Product added successfully!', 'success');
    }
    
    saveConfig();
    loadProductsList();
    cancelProductForm();
}

// Edit product
function editProduct(id) {
    const product = config.products.find(p => p.id === id);
    if (!product) return;
    
    document.getElementById('productForm').style.display = 'block';
    document.getElementById('formTitle').textContent = 'Edit Product';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productImage').value = product.image;
    document.getElementById('productImageFile').value = '';
    uploadedImageData = null;
    
    // Populate and select category
    populateCategoryDropdown();
    document.getElementById('productCategory').value = product.category;
    
    // Show current image preview
    const preview = document.getElementById('imagePreview');
    preview.className = 'image-preview show';
    preview.innerHTML = `
        <img src="${product.image}" alt="Current image" onerror="this.src='https://via.placeholder.com/300?text=Image+Not+Found'">
        <div class="preview-info">
            <p><strong>Current Image:</strong> ${product.image}</p>
        </div>
    `;
    
    // Scroll to form
    document.getElementById('productForm').scrollIntoView({ behavior: 'smooth' });
}

// Delete product
function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }
    
    config.products = config.products.filter(p => p.id !== id);
    saveConfig();
    loadProductsList();
    showToast('Product deleted successfully!', 'success');
}

// Load products list
function loadProductsList() {
    const productsList = document.getElementById('productsList');
    
    if (config.products.length === 0) {
        productsList.innerHTML = '<p style="text-align: center; color: var(--gray); padding: 2rem;">No products yet. Click "Add New Product" to get started.</p>';
        return;
    }
    
    productsList.innerHTML = '';
    
    config.products.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-thumbnail" onerror="this.src='https://via.placeholder.com/100?text=No+Image'">
            <div class="product-details">
                <h4>${product.name}</h4>
                <p>${product.description.substring(0, 100)}${product.description.length > 100 ? '...' : ''}</p>
                <div class="product-meta">
                    <span><i class="fas fa-tag"></i> ${product.price}</span>
                    <span><i class="fas fa-folder"></i> ${product.category}</span>
                </div>
            </div>
            <div class="product-actions">
                <button onclick="editProduct(${product.id})" class="btn-edit">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="deleteProduct(${product.id})" class="btn-delete">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        productsList.appendChild(productItem);
    });
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Save config to localStorage
function saveConfig() {
    localStorage.setItem('siteConfig', JSON.stringify(config));
}
