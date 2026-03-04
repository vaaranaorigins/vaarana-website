// Smart Room Designer - Wizard JavaScript
const config = loadConfig();

// Initialize WhatsApp links
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('whatsapp-btn').href = `https://wa.me/${config.whatsappNumber}`;
    document.getElementById('footer-whatsapp').href = `https://wa.me/${config.whatsappNumber}`;
});

// Designer State
let designerState = {
    currentStep: 1,
    roomType: null,
    quizAnswers: {},
    selectedTemplate: null,
    roomDimensions: { length: 12, width: 10, height: 10 },
    selectedItems: [],
    selectedMaterials: {},
    estimatedPrice: 0
};

// Quiz Questions Database
const quizQuestions = {
    kitchen: [
        {
            id: 'budget',
            question: 'What is your budget range for this kitchen?',
            options: [
                { value: 'budget', label: 'Budget Friendly', icon: '💰', desc: 'Up to ₹2 Lakhs' },
                { value: 'mid', label: 'Mid-Range', icon: '💎', desc: '₹2-4 Lakhs' },
                { value: 'premium', label: 'Premium', icon: '⭐', desc: '₹4+ Lakhs' }
            ]
        },
        {
            id: 'style',
            question: 'Which design style do you prefer?',
            options: [
                { value: 'modern', label: 'Modern', icon: '🔷' },
                { value: 'traditional', label: 'Traditional', icon: '🏛️' },
                { value: 'contemporary', label: 'Contemporary', icon: '✨' }
            ]
        },
        {
            id: 'storage',
            question: 'How important is storage space?',
            options: [
                { value: 'maximum', label: 'Maximum Storage', icon: '📦' },
                { value: 'moderate', label: 'Moderate', icon: '🗄️' },
                { value: 'minimal', label: 'Minimal & Clean', icon: '✨' }
            ]
        },
        {
            id: 'cooking',
            question: 'How often do you cook?',
            options: [
                { value: 'daily', label: 'Daily', icon: '👨‍🍳' },
                { value: 'weekly', label: 'Few times a week', icon: '🍳' },
                { value: 'rarely', label: 'Rarely', icon: '☕' }
            ]
        },
        {
            id: 'appliances',
            question: 'Which appliances are essential?',
            options: [
                { value: 'all', label: 'All Modern', icon: '🔌' },
                { value: 'basic', label: 'Basic Only', icon: '⚡' },
                { value: 'custom', label: 'Custom Selection', icon: '🎯' }
            ]
        }
    ],
    bedroom: [
        {
            id: 'budget',
            question: 'What is your budget range?',
            options: [
                { value: 'budget', label: 'Budget', icon: '💰', desc: 'Up to ₹1.5 Lakhs' },
                { value: 'mid', label: 'Mid-Range', icon: '💎', desc: '₹1.5-3 Lakhs' },
                { value: 'premium', label: 'Premium', icon: '⭐', desc: '₹3+ Lakhs' }
            ]
        },
        {
            id: 'users',
            question: 'Who will use this bedroom?',
            options: [
                { value: 'couple', label: 'Couple', icon: '👫' },
                { value: 'single', label: 'Single Person', icon: '🧑' },
                { value: 'kids', label: 'Kids', icon: '👶' }
            ]
        },
        {
            id: 'wardrobe',
            question: 'Wardrobe preference?',
            options: [
                { value: 'walkin', label: 'Walk-in Closet', icon: '🚪' },
                { value: 'sliding', label: 'Sliding Doors', icon: '↔️' },
                { value: 'hinged', label: 'Traditional Hinged', icon: '🗄️' }
            ]
        },
        {
            id: 'style',
            question: 'Preferred ambiance?',
            options: [
                { value: 'cozy', label: 'Warm & Cozy', icon: '🔥' },
                { value: 'minimal', label: 'Minimal & Modern', icon: '✨' },
                { value: 'luxurious', label: 'Luxurious', icon: '💎' }
            ]
        }
    ],
    living: [
        {
            id: 'budget',
            question: 'Budget range for living room?',
            options: [
                { value: 'budget', label: 'Budget', icon: '💰', desc: 'Up to ₹2 Lakhs' },
                { value: 'mid', label: 'Mid-Range', icon: '💎', desc: '₹2-4 Lakhs' },
                { value: 'premium', label: 'Premium', icon: '⭐', desc: '₹4+ Lakhs' }
            ]
        },
        {
            id: 'usage',
            question: 'Primary use of living room?',
            options: [
                { value: 'entertainment', label: 'Entertainment', icon: '📺' },
                { value: 'family', label: 'Family Gathering', icon: '👨‍👩‍👧‍👦' },
                { value: 'formal', label: 'Formal Guests', icon: '🤝' }
            ]
        },
        {
            id: 'seating',
            question: 'Seating capacity needed?',
            options: [
                { value: 'large', label: '6+ People', icon: '🛋️' },
                { value: 'medium', label: '4-6 People', icon: '💺' },
                { value: 'compact', label: 'Up to 4', icon: '🪑' }
            ]
        },
        {
            id: 'style',
            question: 'Design style preference?',
            options: [
                { value: 'modern', label: 'Modern', icon: '🔷' },
                { value: 'traditional', label: 'Traditional', icon: '🏛️' },
                { value: 'eclectic', label: 'Eclectic Mix', icon: '🎨' }
            ]
        }
    ],
    bathroom: [
        {
            id: 'budget',
            question: 'Budget for bathroom?',
            options: [
                { value: 'budget', label: 'Budget', icon: '💰', desc: 'Up to ₹1 Lakh' },
                { value: 'mid', label: 'Mid-Range', icon: '💎', desc: '₹1-2 Lakhs' },
                { value: 'premium', label: 'Premium', icon: '⭐', desc: '₹2+ Lakhs' }
            ]
        },
        {
            id: 'type',
            question: 'Bathroom type?',
            options: [
                { value: 'master', label: 'Master Bathroom', icon: '🛁' },
                { value: 'common', label: 'Common Bathroom', icon: '🚿' },
                { value: 'guest', label: 'Guest Bathroom', icon: '🚽' }
            ]
        },
        {
            id: 'features',
            question: 'Must-have features?',
            options: [
                { value: 'bathtub', label: 'Bathtub', icon: '🛀' },
                { value: 'shower', label: 'Shower Only', icon: '🚿' },
                { value: 'both', label: 'Both', icon: '✨' }
            ]
        }
    ],
    study: [
        {
            id: 'budget',
            question: 'Budget for study room?',
            options: [
                { value: 'budget', label: 'Budget', icon: '💰', desc: 'Up to ₹1 Lakh' },
                { value: 'mid', label: 'Mid-Range', icon: '💎', desc: '₹1-2 Lakhs' },
                { value: 'premium', label: 'Premium', icon: '⭐', desc: '₹2+ Lakhs' }
            ]
        },
        {
            id: 'users',
            question: 'Who will use this study?',
            options: [
                { value: 'student', label: 'Student', icon: '🎓' },
                { value: 'professional', label: 'Professional/WFH', icon: '💼' },
                { value: 'family', label: 'Family Use', icon: '👨‍👩‍👧' }
            ]
        },
        {
            id: 'storage',
            question: 'Book & file storage needed?',
            options: [
                { value: 'extensive', label: 'Extensive', icon: '📚' },
                { value: 'moderate', label: 'Moderate', icon: '📖' },
                { value: 'minimal', label: 'Minimal', icon: '📋' }
            ]
        }
    ],
    dining: [
        {
            id: 'budget',
            question: 'Budget for dining area?',
            options: [
                { value: 'budget', label: 'Budget', icon: '💰', desc: 'Up to ₹1 Lakh' },
                { value: 'mid', label: 'Mid-Range', icon: '💎', desc: '₹1-2 Lakhs' },
                { value: 'premium', label: 'Premium', icon: '⭐', desc: '₹2+ Lakhs' }
            ]
        },
        {
            id: 'seating',
            question: 'Seating capacity?',
            options: [
                { value: 'small', label: '4 People', icon: '🪑' },
                { value: 'medium', label: '6 People', icon: '🍽️' },
                { value: 'large', label: '8+ People', icon: '👨‍👩‍👧‍👦' }
            ]
        },
        {
            id: 'style',
            question: 'Dining style preference?',
            options: [
                { value: 'formal', label: 'Formal', icon: '🤵' },
                { value: 'casual', label: 'Casual', icon: '👕' },
                { value: 'modern', label: 'Modern', icon: '✨' }
            ]
        }
    ]
};

// Templates Database (based on quiz answers)
const templateDatabase = {
    kitchen: {
        modern_budget: {
            name: 'Compact Modern Kitchen',
            icon: '🍳',
            description: 'Efficient L-shaped layout with essential appliances',
            features: ['L-Shaped Layout', 'Basic Appliances', 'Modular Cabinets', 'Laminate Finish'],
            items: ['L-Shape Counter', 'Upper Cabinets', 'Base Cabinets', 'Gas Stove', 'Refrigerator Space', 'Sink'],
            price: 180000
        },
        modern_mid: {
            name: 'Designer Modular Kitchen',
            icon: '👨‍🍳',
            description: 'U-shaped layout with premium finishes',
            features: ['U-Shaped Layout', 'All Appliances', 'Soft-Close Cabinets', 'Quartz Countertop'],
            recommended: true,
            items: ['U-Shape Counter', 'Upper Cabinets', 'Base Cabinets', 'Tall Units', 'Chimney', 'Dishwasher Space', 'Microwave', 'Refrigerator Space', 'Sink'],
            price: 320000
        },
        traditional_mid: {
            name: 'Classic Indian Kitchen',
            icon: '🏛️',
            description: 'Traditional parallel layout with ample storage',
            features: ['Parallel Layout', 'Vastu Compliant', 'Solid Wood', 'Indian Cooking Focus'],
            items: ['Parallel Counter', 'Upper Cabinets', 'Base Cabinets', 'Gas Stove', 'Spice Rack', 'Utensil Storage', 'Refrigerator Space', 'Sink'],
            price: 250000
        }
    },
    bedroom: {
        modern_budget: {
            name: 'Minimalist Bedroom',
            icon: '🛏️',
            description: 'Clean and simple with essential furniture',
            features: ['Sliding Wardrobe', 'Platform Bed', 'Side Tables', 'Study Desk'],
            items: ['Sliding Wardrobe 6ft', 'Queen Bed', '2 Side Tables', 'Compact Study Desk'],
            price: 120000
        },
        couple_mid: {
            name: 'Luxury Master Bedroom',
            icon: '💎',
            description: 'Complete bedroom suite with walk-in closet',
            features: ['Walk-in Wardrobe', 'King Bed', 'Dressing Area', 'Storage'],
            recommended: true,
            items: ['Walk-in Closet 8ft', 'King Size Bed', 'Dressing Table', 'TV Unit', '2 Side Tables'],
            price: 280000
        },
        kids_budget: {
            name: 'Kids Bedroom Setup',
            icon: '👶',
            description: 'Playful and functional design',
            features: ['Storage Bed', 'Study Table', 'Bookshelf', 'Wardrobe'],
            items: ['Single Bed with Storage', 'Study Table', 'Bookshelf', 'Wardrobe 5ft'],
            price: 95000
        }
    },
    living: {
        modern_mid: {
            name: 'Contemporary Living Room',
            icon: '🛋️',
            description: 'Modern TV unit with display cabinets',
            features: ['TV Wall Unit', 'Display Shelves', 'Side Tables', 'Lighting'],
            recommended: true,
            items: ['TV Wall Unit 8ft', 'Display Cabinet', 'Coffee Table', '2 Side Tables'],
            price: 185000
        },
        traditional_mid: {
            name: 'Classic Living Space',
            icon: '🏛️',
            description: 'Traditional showcase and seating',
            features: ['Showcase Unit', 'Pooja Space', 'Storage', 'Display'],
            items: ['Showcase 7ft', 'Pooja Unit', 'Console Table', 'Display Shelves'],
            price: 165000
        },
        entertainment_premium: {
            name: 'Entertainment Hub',
            icon: '📺',
            description: 'Complete entertainment wall with storage',
            features: ['Full Wall Unit', 'LED Panel', 'Sound System Space', 'Storage'],
            items: ['TV Wall Unit 10ft', 'Side Cabinets', 'Open Shelves', 'LED Panel', 'Wire Management'],
            price: 320000
        }
    },
    bathroom: {
        modern_mid: {
            name: 'Modern Bathroom Suite',
            icon: '🚿',
            description: 'Contemporary fixtures with storage',
            features: ['Vanity Unit', 'Mirror Cabinet', 'Shower Enclosure', 'Storage'],
            recommended: true,
            items: ['Vanity Cabinet 4ft', 'Mirror Cabinet', 'Shower Enclosure', 'Wall Shelves'],
            price: 145000
        },
        master_premium: {
            name: 'Luxury Master Bath',
            icon: '🛁',
            description: 'Premium fixtures with bathtub',
            features: ['Bathtub', 'Dual Vanity', 'Rain Shower', 'Premium Tiles'],
            items: ['Bathtub', 'Dual Vanity 6ft', 'Rain Shower', 'Mirror Cabinets', 'Storage Unit'],
            price: 285000
        },
        budget_basic: {
            name: 'Essential Bathroom',
            icon: '🚽',
            description: 'Functional and clean design',
            features: ['Basic Vanity', 'Mirror', 'Shower', 'Storage'],
            items: ['Vanity 3ft', 'Mirror', 'Shower Area', 'Wall Cabinet'],
            price: 75000
        }
    },
    study: {
        professional_mid: {
            name: 'Home Office Setup',
            icon: '💼',
            description: 'Professional workspace with storage',
            features: ['L-Shaped Desk', 'File Storage', 'Bookshelf', 'Ergonomic'],
            recommended: true,
            items: ['L-Shaped Desk 6ft', 'Filing Cabinet', 'Bookshelf 7ft', 'Drawer Unit'],
            price: 125000
        },
        student_budget: {
            name: 'Study Corner',
            icon: '🎓',
            description: 'Compact study area',
            features: ['Study Table', 'Bookshelf', 'Storage', 'Lighting'],
            items: ['Study Table 4ft', 'Bookshelf 6ft', 'Drawer Unit'],
            price: 65000
        }
    ],
    dining: {
        formal_mid: {
            name: 'Formal Dining Setup',
            icon: '🍽️',
            description: '6-seater with display unit',
            features: ['Dining Table 6-seater', 'Chairs', 'Crockery Unit', 'Display'],
            recommended: true,
            items: ['Dining Table 6ft', '6 Chairs', 'Crockery Unit', 'Display Shelves'],
            price: 145000
        },
        casual_budget: {
            name: 'Casual Dining Space',
            icon: '🪑',
            description: '4-seater compact dining',
            features: ['Compact Table', '4 Chairs', 'Storage'],
            items: ['Dining Table 4ft', '4 Chairs', 'Side Cabinet'],
            price: 75000
        }
    }
};

// Materials Database
const materialsDatabase = {
    kitchen: [
        {
            category: 'Countertop Material',
            icon: '🪨',
            options: [
                { name: 'Granite', icon: '🪨', price: 450, unit: 'per sqft' },
                { name: 'Quartz', icon: '💎', price: 550, unit: 'per sqft' },
                { name: 'Marble', icon: '⚪', price: 650, unit: 'per sqft' },
                { name: 'Laminate', icon: '📄', price: 150, unit: 'per sqft' }
            ]
        },
        {
            category: 'Cabinet Finish',
            icon: '🎨',
            options: [
                { name: 'Laminate', icon: '📄', price: 0 },
                { name: 'Acrylic Finish', icon: '✨', price: 25000 },
                { name: 'PU Finish', icon: '🎨', price: 15000 },
                { name: 'Membrane', icon: '📋', price: 20000 }
            ]
        }
    ],
    bedroom: [
        {
            category: 'Wardrobe Material',
            icon: '🚪',
            options: [
                { name: 'Plywood', icon: '🌳', price: 0 },
                { name: 'MDF', icon: '📦', price: -15000 },
                { name: 'Particle Board', icon: '🔲', price: -25000 }
            ]
        },
        {
            category: 'Wardrobe Finish',
            icon: '🎨',
            options: [
                { name: 'Laminate', icon: '📄', price: 0 },
                { name: 'Acrylic/Glass', icon: '✨', price: 30000 },
                { name: 'Veneer', icon: '🌳', price: 20000 }
            ]
        }
    ],
    living: [
        {
            category: 'TV Unit Material',
            icon: '📺',
            options: [
                { name: 'Plywood', icon: '🌳', price: 0 },
                { name: 'MDF', icon: '📦', price: -10000 }
            ]
        },
        {
            category: 'Finish',
            icon: '🎨',
            options: [
                { name: 'Laminate', icon: '📄', price: 0 },
                { name: 'Acrylic', icon: '✨', price: 25000 },
                { name: 'PU Paint', icon: '🎨', price: 15000 }
            ]
        }
    ],
    bathroom: [
        {
            category: 'Vanity Material',
            icon: '🗄️',
            options: [
                { name: 'Waterproof Ply', icon: '💧', price: 0 },
                { name: 'PVC', icon: '📦', price: -8000 },
                { name: 'Solid Wood', icon: '🪵', price: 15000 }
            ]
        },
        {
            category: 'Countertop',
            icon: '🪨',
            options: [
                { name: 'Granite', icon: '🪨', price: 250, unit: 'per sqft' },
                { name: 'Quartz', icon: '💎', price: 350, unit: 'per sqft' }
            ]
        }
    ],
    study: [
        {
            category: 'Desk Material',
            icon: '📚',
            options: [
                { name: 'Plywood', icon: '🌳', price: 0 },
                { name: 'MDF', icon: '📦', price: -8000 }
            ]
        },
        {
            category: 'Finish',
            icon: '🎨',
            options: [
                { name: 'Laminate', icon: '📄', price: 0 },
                { name: 'Veneer', icon: '🌳', price: 12000 }
            ]
        }
    ],
    dining: [
        {
            category: 'Table Material',
            icon: '🍽️',
            options: [
                { name: 'Solid Wood', icon: '🪵', price: 0 },
                { name: 'Engineered Wood', icon: '📦', price: -15000 }
            ]
        },
        {
            category: 'Finish',
            icon: '🎨',
            options: [
                { name: 'Polish', icon: '✨', price: 0 },
                { name: 'Paint', icon: '🎨', price: 5000 }
            ]
        }
    ]
};

// STEP 1: Room Type Selection
function selectRoomType(roomType) {
    // Update state
    designerState.roomType = roomType;
    
    // Update UI
    document.querySelectorAll('.room-type-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    
    // Wait a moment then move to next step
    setTimeout(() => {
        nextStep();
    }, 500);
}

// STEP 2: Load and handle quiz
function loadQuiz() {
    const container = document.getElementById('quizContainer');
    const questions = quizQuestions[designerState.roomType] || quizQuestions.kitchen;
    
    container.innerHTML = '';
    
    questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.innerHTML = `
            <div class="question-number">Question ${index + 1} of ${questions.length}</div>
            <div class="question-text">${q.question}</div>
            <div class="quiz-options">
                ${q.options.map(opt => `
                    <div class="quiz-option" onclick="selectQuizOption('${q.id}', '${opt.value}', this)">
                        <i class="fas fa-${opt.icon || 'check'}"></i>
                        <div><strong>${opt.label}</strong></div>
                        ${opt.desc ? `<small>${opt.desc}</small>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(questionDiv);
    });
}

function selectQuizOption(questionId, value, element) {
    // Save answer
    designerState.quizAnswers[questionId] = value;
    
    // Update UI
    const parent = element.parentElement;
    parent.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    
    // Check if all answered
    const totalQuestions = quizQuestions[designerState.roomType].length;
    const answeredQuestions = Object.keys(designerState.quizAnswers).length;
    
    if (answeredQuestions === totalQuestions) {
        document.getElementById('quizNextBtn').disabled = false;
    }
}

// STEP 3: Load Templates based on quiz
function loadTemplates() {
    const container = document.getElementById('templatesGrid');
    const answers = designerState.quizAnswers;
    const roomType = designerState.roomType;
    
    // Get suitable templates based on answers
    const templates = getRecommendedTemplates(roomType, answers);
    
    container.innerHTML = '';
    
    templates.forEach(template => {
        const card = document.createElement('div');
        card.className = 'template-card';
        card.onclick = () => selectTemplate(template, card);
        
        card.innerHTML = `
            <div class="template-image">
                ${template.icon}
                ${template.recommended ? '<div class="template-recommended">Recommended</div>' : ''}
            </div>
            <div class="template-info">
                <h3>${template.name}</h3>
                <p>${template.description}</p>
                <ul class="template-features">
                    ${template.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
                <div style="margin-top: 1rem; font-size: 1.2rem; font-weight: 700; color: var(--primary-color);">
                    Starting from ₹${(template.price / 1000).toFixed(0)}K
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

function getRecommendedTemplates(roomType, answers) {
    const templates = templateDatabase[roomType] || {};
    const result = [];
    
    // Logic to select 3 best templates based on quiz answers
    Object.entries(templates).forEach(([key, template]) => {
        result.push({ ...template, id: key });
    });
    
    return result.slice(0, 3);
}

function selectTemplate(template, card) {
    designerState.selectedTemplate = template;
    designerState.selectedItems = [...template.items];
    designerState.estimatedPrice = template.price;
    
    document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    
    document.getElementById('templateNextBtn').disabled = false;
}

// STEP 4: Customize
function loadCustomization() {
    document.getElementById('previewTitle').textContent = `Your ${designerState.roomType.charAt(0).toUpperCase() + designerState.roomType.slice(1)} Design`;
    updateSelectedItemsList();
}

function updateRoomSize() {
    designerState.roomDimensions.length = parseInt(document.getElementById('roomLength').value);
    designerState.roomDimensions.width = parseInt(document.getElementById('roomWidth').value);
    designerState.roomDimensions.height = parseInt(document.getElementById('roomHeight').value);
}

function switchView(view) {
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    const visualization = document.getElementById('designVisualization');
    if (view === '3d') {
        visualization.innerHTML = '<div style="font-size: 1rem;">3D View feature coming soon!</div>';
    } else {
        visualization.innerHTML = '<div style="font-size: 1rem;">2D layout view of your selected items</div>';
    }
}

function updateSelectedItemsList() {
    const list = document.getElementById('itemsList');
    list.innerHTML = designerState.selectedItems.map(item => `<li>${item}</li>`).join('');
}

// STEP 5: Materials
function loadMaterials() {
    const container = document.getElementById('materialsContainer');
    const materials = materialsDatabase[designerState.roomType] || [];
    
    container.innerHTML = '';
    
    materials.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'material-category';
        
        categoryDiv.innerHTML = `
            <h3>${category.icon} ${category.category}</h3>
            <div class="material-options">
                ${category.options.map(opt => `
                    <div class="material-option" onclick="selectMaterial('${category.category}', '${opt.name}', ${opt.price}, this)">
                        <div class="material-icon">${opt.icon}</div>
                        <div class="material-name">${opt.name}</div>
                        <div class="material-description">
                            ${opt.price > 0 ? `+₹${opt.price.toLocaleString()}` : opt.price < 0 ? `-₹${Math.abs(opt.price).toLocaleString()}` : 'Included'}
                            ${opt.unit ? ` ${opt.unit}` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        container.appendChild(categoryDiv);
    });
}

function selectMaterial(category, material, price, element) {
    // Save selection
    if (!designerState.selectedMaterials[category]) {
        designerState.selectedMaterials[category] = {};
    }
    
    // Remove previous price adjustment
    if (designerState.selectedMaterials[category].price) {
        designerState.estimatedPrice -= designerState.selectedMaterials[category].price;
    }
    
    // Save new selection
    designerState.selectedMaterials[category] = { name: material, price };
    designerState.estimatedPrice += price;
    
    // Update UI
    const parent = element.parentElement;
    parent.querySelectorAll('.material-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
}

// STEP 6: Summary
function loadSummary() {
    // Room details
    document.getElementById('roomDetailsSummary').innerHTML = `
        <p><strong>Room Type:</strong> ${designerState.roomType.charAt(0).toUpperCase() + designerState.roomType.slice(1)}</p>
        <p><strong>Dimensions:</strong> ${designerState.roomDimensions.length}ft × ${designerState.roomDimensions.width}ft × ${designerState.roomDimensions.height}ft</p>
        <p><strong>Design Style:</strong> ${designerState.selectedTemplate?.name || 'Custom'}</p>
    `;
    
    // Items
    document.getElementById('itemsSummary').innerHTML = `
        <ul style="list-style: none; padding: 0;">
            ${designerState.selectedItems.map(item => `<li style="padding: 0.5rem 0;">✓ ${item}</li>`).join('')}
        </ul>
    `;
    
    // Materials
    const materialsHTML = Object.entries(designerState.selectedMaterials).map(([category, data]) => 
        `<p><strong>${category}:</strong> ${data.name}</p>`
    ).join('');
    document.getElementById('materialsSummary').innerHTML = materialsHTML || '<p>Standard materials</p>';
    
    // Price
    document.getElementById('priceEstimate').querySelector('.price-amount').textContent = 
        `₹ ${(designerState.estimatedPrice / 1000).toFixed(0)}K - ${((designerState.estimatedPrice * 1.2) / 1000).toFixed(0)}K`;
    
    // Final preview
    document.getElementById('finalPreview').innerHTML = designerState.selectedTemplate?.icon || '🏠';
}

// Navigation
function nextStep() {
    const currentStep = designerState.currentStep;
    
    // Prepare next step
    if (currentStep === 1 && designerState.roomType) {
        designerState.currentStep = 2;
        loadQuiz();
    } else if (currentStep === 2) {
        designerState.currentStep = 3;
        loadTemplates();
    } else if (currentStep === 3 && designerState.selectedTemplate) {
        designerState.currentStep = 4;
        loadCustomization();
    } else if (currentStep === 4) {
        designerState.currentStep = 5;
        loadMaterials();
    } else if (currentStep === 5) {
        designerState.currentStep = 6;
        loadSummary();
    } else {
        return; // Can't proceed
    }
    
    // Update UI
    updateStepDisplay();
    updateProgressBar();
}

function previousStep() {
    if (designerState.currentStep > 1) {
        designerState.currentStep--;
        updateStepDisplay();
        updateProgressBar();
    }
}

function updateStepDisplay() {
    // Hide all steps
    document.querySelectorAll('.wizard-step').forEach(step => step.classList.remove('active'));
    
    // Show current step
    document.getElementById(`step${designerState.currentStep}`).classList.add('active');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgressBar() {
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        const stepNum = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNum < designerState.currentStep) {
            step.classList.add('completed');
        } else if (stepNum === designerState.currentStep) {
            step.classList.add('active');
        }
    });
}

// Final actions
function downloadDesign() {
    alert('Design download feature coming soon! For now, screenshot your summary or share via WhatsApp.');
}

function getDetailedQuote() {
    const roomName = designerState.roomType.charAt(0).toUpperCase() + designerState.roomType.slice(1);
    
    let message = `Hi! I've designed my ${roomName} using your Smart Designer.\n\n`;
    message += `📐 Room Dimensions: ${designerState.roomDimensions.length}ft × ${designerState.roomDimensions.width}ft × ${designerState.roomDimensions.height}ft\n\n`;
    message += `🎨 Selected Design: ${designerState.selectedTemplate?.name || 'Custom'}\n\n`;
    message += `📦 Items Included:\n${designerState.selectedItems.map((item, i) => `${i + 1}. ${item}`).join('\n')}\n\n`;
    
    if (Object.keys(designerState.selectedMaterials).length > 0) {
        message += `🪨 Selected Materials:\n`;
        Object.entries(designerState.selectedMaterials).forEach(([category, data]) => {
            message += `- ${category}: ${data.name}\n`;
        });
        message += '\n';
    }
    
    message += `💰 Estimated Budget: ₹${(designerState.estimatedPrice / 1000).toFixed(0)}K - ${((designerState.estimatedPrice * 1.2) / 1000).toFixed(0)}K\n\n`;
    message += `Please provide a detailed quotation with:\n`;
    message += `- Exact pricing\n`;
    message += `- Timeline\n`;
    message += `- Free design consultation\n`;
    
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Initialize
updateProgressBar();
