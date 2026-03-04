// Room Designer Configuration
const roomDesigns = {
    kitchen: {
        title: "Design Your Kitchen",
        icon: "utensils",
        options: [
            {
                name: "Kitchen Dimensions",
                type: "dimensions",
                fields: [
                    { label: "Length (feet)", id: "length", placeholder: "10" },
                    { label: "Width (feet)", id: "width", placeholder: "8" },
                    { label: "Height (feet)", id: "height", placeholder: "9" }
                ]
            },
            {
                name: "Kitchen Shape",
                type: "shape",
                choices: [
                    { name: "L-Shape", image: "🔲", description: "Corner layout, space-efficient" },
                    { name: "U-Shape", image: "⚪", description: "Three-wall layout, maximum storage" },
                    { name: "Parallel", image: "▭", description: "Two parallel counters" },
                    { name: "Island", image: "🏝️", description: "With central island" },
                    { name: "Straight", image: "▬", description: "Single wall layout" }
                ]
            },
            {
                name: "Cabinet Style",
                type: "cabinet",
                choices: [
                    { name: "Modern Glossy", color: "#FFFFFF", finish: "High gloss white" },
                    { name: "Classic Wood", color: "#8B4513", finish: "Natural oak finish" },
                    { name: "Contemporary Gray", color: "#808080", finish: "Matte gray" },
                    { name: "Dark Walnut", color: "#3E2723", finish: "Rich walnut" },
                    { name: "Cream Shaker", color: "#FFFDD0", finish: "Soft cream" }
                ]
            },
            {
                name: "Countertop Material",
                type: "countertop",
                choices: [
                    { name: "Granite", price: "Premium" },
                    { name: "Marble", price: "Luxury" },
                    { name: "Quartz", price: "Premium" },
                    { name: "Laminate", price: "Budget-friendly" },
                    { name: "Solid Surface", price: "Mid-range" }
                ]
            },
            {
                name: "Appliances",
                type: "appliances",
                multiSelect: true,
                choices: [
                    { name: "Refrigerator", icon: "🧊", required: true },
                    { name: "Microwave", icon: "📡" },
                    { name: "Dishwasher", icon: "🍽️" },
                    { name: "Gas Stove", icon: "🔥", required: true },
                    { name: "Chimney", icon: "🌬️" },
                    { name: "Water Purifier", icon: "💧" },
                    { name: "Oven", icon: "🔥" }
                ]
            },
            {
                name: "Storage Options",
                type: "storage",
                multiSelect: true,
                choices: [
                    { name: "Overhead Cabinets", icon: "📦" },
                    { name: "Base Cabinets", icon: "🗄️" },
                    { name: "Tall Units", icon: "🏢" },
                    { name: "Corner Carousel", icon: "🔄" },
                    { name: "Pull-out Drawers", icon: "↔️" },
                    { name: "Open Shelves", icon: "📚" }
                ]
            }
        ]
    },
    bedroom: {
        title: "Design Your Bedroom",
        icon: "bed",
        options: [
            {
                name: "Room Dimensions",
                type: "dimensions",
                fields: [
                    { label: "Length (feet)", id: "length", placeholder: "12" },
                    { label: "Width (feet)", id: "width", placeholder: "10" },
                    { label: "Height (feet)", id: "height", placeholder: "10" }
                ]
            },
            {
                name: "Bed Size",
                type: "bedsize",
                choices: [
                    { name: "King Size", size: "72\" x 72\"", image: "👑" },
                    { name: "Queen Size", size: "60\" x 72\"", image: "♕" },
                    { name: "Double Bed", size: "54\" x 72\"", image: "🛏️" },
                    { name: "Single Bed", size: "36\" x 72\"", image: "🛌" }
                ]
            },
            {
                name: "Wardrobe Style",
                type: "wardrobe",
                choices: [
                    { name: "Sliding Door", doors: "2-3 sliding panels" },
                    { name: "Hinged Door", doors: "2-4 swing doors" },
                    { name: "Walk-in Closet", doors: "Open wardrobe room" },
                    { name: "Built-in Wall Unit", doors: "Floor to ceiling" }
                ]
            },
            {
                name: "Wardrobe Finish",
                type: "finish",
                choices: [
                    { name: "Glossy White", color: "#FFFFFF" },
                    { name: "Wood Veneer", color: "#8B4513" },
                    { name: "Mirror Finish", color: "#C0C0C0" },
                    { name: "Matte Black", color: "#000000" },
                    { name: "Custom Color", color: "#4A90E2" }
                ]
            },
            {
                name: "Furniture Items",
                type: "furniture",
                multiSelect: true,
                choices: [
                    { name: "Bed with Storage", icon: "🛏️" },
                    { name: "Nightstands (2)", icon: "🕯️" },
                    { name: "Dressing Table", icon: "💄" },
                    { name: "Study Table", icon: "📚" },
                    { name: "Seating Chair", icon: "🪑" },
                    { name: "TV Unit", icon: "📺" }
                ]
            },
            {
                name: "Lighting Options",
                type: "lighting",
                multiSelect: true,
                choices: [
                    { name: "Ceiling Light", icon: "💡" },
                    { name: "Bedside Lamps", icon: "🕯️" },
                    { name: "Wardrobe Lights", icon: "✨" },
                    { name: "Cove Lighting", icon: "🌟" },
                    { name: "Reading Light", icon: "📖" }
                ]
            }
        ]
    },
    bathroom: {
        title: "Design Your Bathroom",
        icon: "bath",
        options: [
            {
                name: "Bathroom Dimensions",
                type: "dimensions",
                fields: [
                    { label: "Length (feet)", id: "length", placeholder: "8" },
                    { label: "Width (feet)", id: "width", placeholder: "6" },
                    { label: "Height (feet)", id: "height", placeholder: "9" }
                ]
            },
            {
                name: "Bathroom Type",
                type: "bathtype",
                choices: [
                    { name: "Full Bathroom", features: "Toilet, Sink, Shower, Tub" },
                    { name: "3/4 Bathroom", features: "Toilet, Sink, Shower" },
                    { name: "Half Bathroom", features: "Toilet, Sink only" },
                    { name: "Master Bathroom", features: "Full + Premium fixtures" }
                ]
            },
            {
                name: "Fixtures",
                type: "fixtures",
                multiSelect: true,
                choices: [
                    { name: "Western Toilet", icon: "🚽", required: true },
                    { name: "Wash Basin", icon: "🚰", required: true },
                    { name: "Shower", icon: "🚿" },
                    { name: "Bathtub", icon: "🛁" },
                    { name: "Bidet", icon: "💧" },
                    { name: "Geyser", icon: "♨️" }
                ]
            },
            {
                name: "Tiles & Flooring",
                type: "tiles",
                choices: [
                    { name: "Ceramic Tiles", finish: "Classic & affordable" },
                    { name: "Porcelain Tiles", finish: "Water-resistant" },
                    { name: "Marble", finish: "Luxury finish" },
                    { name: "Mosaic", finish: "Decorative patterns" },
                    { name: "Anti-slip Tiles", finish: "Safety first" }
                ]
            },
            {
                name: "Storage Solutions",
                type: "storage",
                multiSelect: true,
                choices: [
                    { name: "Vanity Cabinet", icon: "🗄️" },
                    { name: "Mirror Cabinet", icon: "🪞" },
                    { name: "Wall Shelves", icon: "📦" },
                    { name: "Towel Rack", icon: "🧺" },
                    { name: "Corner Shelf", icon: "📐" }
                ]
            },
            {
                name: "Accessories",
                type: "accessories",
                multiSelect: true,
                choices: [
                    { name: "Large Mirror", icon: "🪞" },
                    { name: "Exhaust Fan", icon: "💨" },
                    { name: "Towel Heater", icon: "🔥" },
                    { name: "Soap Dispenser", icon: "🧼" },
                    { name: "Tissue Holder", icon: "🧻" }
                ]
            }
        ]
    },
    living: {
        title: "Design Your Living Room",
        icon: "couch",
        options: [
            {
                name: "Room Dimensions",
                type: "dimensions",
                fields: [
                    { label: "Length (feet)", id: "length", placeholder: "15" },
                    { label: "Width (feet)", id: "width", placeholder: "12" },
                    { label: "Height (feet)", id: "height", placeholder: "10" }
                ]
            },
            {
                name: "Layout Style",
                type: "layout",
                choices: [
                    { name: "L-Shaped Seating", style: "Corner sofa arrangement" },
                    { name: "U-Shaped Seating", style: "Wrap-around comfort" },
                    { name: "Face-to-Face", style: "Conversation setup" },
                    { name: "Open Layout", style: "Flexible arrangement" }
                ]
            },
            {
                name: "Seating Options",
                type: "seating",
                multiSelect: true,
                choices: [
                    { name: "3-Seater Sofa", icon: "🛋️" },
                    { name: "2-Seater Sofa", icon: "🛋️" },
                    { name: "Recliners (2)", icon: "💺" },
                    { name: "Accent Chairs", icon: "🪑" },
                    { name: "Ottoman", icon: "🔲" }
                ]
            },
            {
                name: "Entertainment Unit",
                type: "entertainment",
                choices: [
                    { name: "Wall-Mounted TV Unit", size: "Sleek & modern" },
                    { name: "Floor TV Cabinet", size: "With storage" },
                    { name: "Full Wall Unit", size: "Maximum storage" },
                    { name: "Corner TV Unit", size: "Space-saving" }
                ]
            },
            {
                name: "Storage Furniture",
                type: "storage",
                multiSelect: true,
                choices: [
                    { name: "Bookshelf", icon: "📚" },
                    { name: "Display Cabinet", icon: "🏺" },
                    { name: "Coffee Table", icon: "☕" },
                    { name: "Side Tables", icon: "🪑" },
                    { name: "Console Table", icon: "🖼️" }
                ]
            },
            {
                name: "Color Scheme",
                type: "colors",
                choices: [
                    { name: "Neutral Tones", palette: "Beige, Cream, White" },
                    { name: "Bold & Vibrant", palette: "Deep Blues, Rich Golds" },
                    { name: "Earthy & Warm", palette: "Browns, Terracotta" },
                    { name: "Modern Monochrome", palette: "Black, White, Gray" },
                    { name: "Custom Palette", palette: "Your choice" }
                ]
            }
        ]
    },
    study: {
        title: "Design Your Study Room",
        icon: "book",
        options: [
            {
                name: "Room Dimensions",
                type: "dimensions",
                fields: [
                    { label: "Length (feet)", id: "length", placeholder: "10" },
                    { label: "Width (feet)", id: "width", placeholder: "8" },
                    { label: "Height (feet)", id: "height", placeholder: "9" }
                ]
            },
            {
                name: "Study Table",
                type: "desk",
                choices: [
                    { name: "L-Shaped Desk", size: "Corner workstation" },
                    { name: "Straight Desk", size: "Classic design" },
                    { name: "U-Shaped Desk", size: "Maximum workspace" },
                    { name: "Standing Desk", size: "Adjustable height" },
                    { name: "Compact Desk", size: "Space-saving" }
                ]
            },
            {
                name: "Storage Solutions",
                type: "storage",
                multiSelect: true,
                choices: [
                    { name: "Bookshelf Wall", icon: "📚" },
                    { name: "Filing Cabinet", icon: "🗄️" },
                    { name: "Overhead Shelves", icon: "📦" },
                    { name: "Drawer Unit", icon: "🗂️" },
                    { name: "Display Cabinet", icon: "🏆" }
                ]
            },
            {
                name: "Seating",
                type: "chair",
                choices: [
                    { name: "Ergonomic Office Chair", comfort: "Full back support" },
                    { name: "Executive Chair", comfort: "Leather finish" },
                    { name: "Gaming Chair", comfort: "High comfort" },
                    { name: "Study Chair", comfort: "Classic design" }
                ]
            },
            {
                name: "Lighting Setup",
                type: "lighting",
                multiSelect: true,
                choices: [
                    { name: "Ceiling Light", icon: "💡" },
                    { name: "Desk Lamp", icon: "🕯️" },
                    { name: "Floor Lamp", icon: "🌟" },
                    { name: "Wall Sconces", icon: "✨" },
                    { name: "LED Strip", icon: "🌈" }
                ]
            },
            {
                name: "Additional Features",
                type: "features",
                multiSelect: true,
                choices: [
                    { name: "Reading Nook", icon: "📖" },
                    { name: "Pin Board", icon: "📌" },
                    { name: "Whiteboard", icon: "⬜" },
                    { name: "Sofa/Couch", icon: "🛋️" },
                    { name: "Mini Fridge", icon: "🧊" }
                ]
            }
        ]
    }
};

// Current selections
let currentRoom = 'kitchen';
let selections = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    selectRoom('kitchen');
});

// Select room
function selectRoom(room) {
    currentRoom = room;
    selections = {};
    
    // Update active button
    document.querySelectorAll('.room-btn').forEach(btn => btn.classList.remove('active'));
    event.target.closest('.room-btn').classList.add('active');
    
    // Update title
    document.getElementById('roomTitle').innerHTML = `<i class="fas fa-${roomDesigns[room].icon}"></i> ${roomDesigns[room].title}`;
    
    // Load customization options
    loadCustomizationOptions(room);
    
    // Reset summary
    updateSummary();
}

// Load customization options
function loadCustomizationOptions(room) {
    const container = document.getElementById('customizationPanels');
    container.innerHTML = '';
    
    roomDesigns[room].options.forEach((option, index) => {
        const panel = createOptionPanel(option, index);
        container.appendChild(panel);
    });
}

// Create option panel
function createOptionPanel(option, index) {
    const panel = document.createElement('div');
    panel.className = 'option-panel';
    
    let content = `
        <h3 class="option-title">
            <span class="option-number">${index + 1}</span>
            ${option.name}
        </h3>
    `;
    
    if (option.type === 'dimensions') {
        content += createDimensionsInput(option);
    } else if (option.multiSelect) {
        content += createMultiSelectOptions(option);
    } else {
        content += createSingleSelectOptions(option);
    }
    
    panel.innerHTML = content;
    return panel;
}

// Create dimensions input
function createDimensionsInput(option) {
    let html = '<div class="dimensions-grid">';
    option.fields.forEach(field => {
        html += `
            <div class="dimension-input">
                <label>${field.label}</label>
                <input type="number" 
                       placeholder="${field.placeholder}" 
                       onchange="updateDimension('${field.id}', this.value)"
                       min="1" max="50">
            </div>
        `;
    });
    html += '</div>';
    return html;
}

// Create single select options
function createSingleSelectOptions(option) {
    let html = '<div class="options-grid single-select">';
    option.choices.forEach((choice, idx) => {
        const details = Object.entries(choice)
            .filter(([key]) => key !== 'name' && key !== 'color')
            .map(([key, val]) => `<small>${val}</small>`)
            .join('');
        
        const colorStyle = choice.color ? `style="border-left: 5px solid ${choice.color}"` : '';
        
        html += `
            <div class="option-choice" ${colorStyle} onclick="selectOption('${option.type}', ${idx}, false)">
                ${choice.image || choice.icon || '✓'}
                <strong>${choice.name}</strong>
                ${details}
            </div>
        `;
    });
    html += '</div>';
    return html;
}

// Create multi-select options
function createMultiSelectOptions(option) {
    let html = '<div class="options-grid multi-select">';
    option.choices.forEach((choice, idx) => {
        const required = choice.required ? '<span class="required-badge">Required</span>' : '';
        html += `
            <div class="option-choice multi" onclick="selectOption('${option.type}', ${idx}, true)">
                <div class="checkbox-icon">☐</div>
                ${choice.icon || ''}
                <strong>${choice.name}</strong>
                ${required}
            </div>
        `;
    });
    html += '</div>';
    return html;
}

// Select option
function selectOption(type, index, isMulti) {
    const option = roomDesigns[currentRoom].options.find(opt => opt.type === type);
    const choice = option.choices[index];
    
    if (isMulti) {
        // Multi-select
        if (!selections[type]) selections[type] = [];
        const idx = selections[type].findIndex(s => s === choice.name);
        
        if (idx > -1) {
            selections[type].splice(idx, 1);
        } else {
            selections[type].push(choice.name);
        }
        
        // Update checkbox visual
        const elements = document.querySelectorAll(`[onclick*="${type}"]`);
        const element = elements[index];
        const checkbox = element.querySelector('.checkbox-icon');
        if (selections[type].includes(choice.name)) {
            checkbox.textContent = '☑';
            element.classList.add('selected');
        } else {
            checkbox.textContent = '☐';
            element.classList.remove('selected');
        }
    } else {
        // Single select
        selections[type] = choice.name;
        
        // Update visual
        document.querySelectorAll(`[onclick*="${type}"]`).forEach(el => el.classList.remove('selected'));
        event.target.closest('.option-choice').classList.add('selected');
    }
    
    updateSummary();
}

// Update dimension
function updateDimension(field, value) {
    if (!selections.dimensions) selections.dimensions = {};
    selections.dimensions[field] = value;
    updateSummary();
}

// Update summary
function updateSummary() {
    const container = document.getElementById('summaryContent');
    
    if (Object.keys(selections).length === 0) {
        container.innerHTML = '<p class="empty-state">No selections yet</p>';
        return;
    }
    
    let html = '<div class="summary-list">';
    Object.entries(selections).forEach(([key, value]) => {
        const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
        let displayValue = Array.isArray(value) ? value.join(', ') : 
                          typeof value === 'object' ? Object.entries(value).map(([k,v]) => `${k}: ${v}ft`).join(', ') :
                          value;
        
        html += `
            <div class="summary-row">
                <strong>${label}:</strong>
                <span>${displayValue}</span>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
}

// Reset design
function resetDesign() {
    if (confirm('Are you sure you want to reset all selections?')) {
        selections = {};
        selectRoom(currentRoom);
    }
}

// Get quote via WhatsApp
function getQuote() {
    if (Object.keys(selections).length === 0) {
        alert('Please make some selections first!');
        return;
    }
    
    const config = loadConfig();
    const roomName = roomDesigns[currentRoom].title;
    
    let message = `Hi! I'd like to get a quote for ${roomName}\n\n`;
    message += `My Selections:\n`;
    message += `━━━━━━━━━━━━━━━\n`;
    
    Object.entries(selections).forEach(([key, value]) => {
        const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
        let displayValue = Array.isArray(value) ? value.join(', ') :
                          typeof value === 'object' ? Object.entries(value).map(([k,v]) => `${k}: ${v}ft`).join(', ') :
                          value;
        message += `\n${label}: ${displayValue}`;
    });
    
    message += `\n\nPlease provide a quote with timeline.`;
    
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}
