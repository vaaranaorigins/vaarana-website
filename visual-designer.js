// Visual Room Designer with Drag & Drop
let currentRoom = 'kitchen';
let placedItems = [];
let selectedItem = null;
let itemIdCounter = 0;
let selectedMaterials = {};

// Object Library - Categorized by Room with Shapes First
const objectLibrary = {
    kitchen: [
        {
            category: "1️⃣ Kitchen Shapes & Layouts",
            icon: "📐",
            items: [
                { name: "L-Shape Layout", icon: "🔲", color: "#E8E8E8", width: 240, height: 180, type: "shape" },
                { name: "U-Shape Layout", icon: "⊔", color: "#E8E8E8", width: 260, height: 200, type: "shape" },
                { name: "Parallel/Galley", icon: "▭", color: "#E8E8E8", width: 250, height: 120, type: "shape" },
                { name: "Island Kitchen", icon: "🏝️", color: "#E8E8E8", width: 280, height: 220, type: "shape" },
                { name: "Straight/Single Wall", icon: "▬", color: "#E8E8E8", width: 280, height: 100, type: "shape" },
                { name: "G-Shape Layout", icon: "⌈⌋", color: "#E8E8E8", width: 260, height: 200, type: "shape" }
            ]
        },
        {
            category: "2️⃣ Appliances",
            icon: "🔌",
            items: [
                { name: "Refrigerator", icon: "🧊", color: "#C0C0C0", width: 80, height: 150, type: "appliance" },
                { name: "Gas Stove 4-Burner", icon: "🔥", color: "#000000", width: 100, height: 80, type: "appliance" },
                { name: "Microwave Oven", icon: "📡", color: "#FFFFFF", width: 70, height: 50, type: "appliance" },
                { name: "Dishwasher", icon: "🍽️", color: "#808080", width: 80, height: 90, type: "appliance" },
                { name: "Chimney/Hood", icon: "🌬️", color: "#696969", width: 100, height: 60, type: "appliance" },
                { name: "Built-in Oven", icon: "♨️", color: "#2F4F4F", width: 80, height: 80, type: "appliance" },
                { name: "Water Purifier", icon: "💧", color: "#4169E1", width: 40, height: 60, type: "appliance" },
                { name: "Kitchen Sink", icon: "🚰", color: "#C0C0C0", width: 90, height: 70, type: "appliance" }
            ]
        },
        {
            category: "3️⃣ Cabinets & Storage",
            icon: "🗄️",
            colorCustomizable: true,
            items: [
                { name: "Upper Wall Cabinet", icon: "📦", color: "#8B4513", width: 120, height: 80, type: "cabinet" },
                { name: "Base Cabinet", icon: "🗄️", color: "#8B4513", width: 120, height: 90, type: "cabinet" },
                { name: "Tall Storage Unit", icon: "🏢", color: "#A0522D", width: 80, height: 180, type: "cabinet" },
                { name: "Corner Cabinet", icon: "📐", color: "#D2691E", width: 100, height: 100, type: "cabinet" },
                { name: "Open Shelf Unit", icon: "📚", color: "#8B4513", width: 100, height: 70, type: "cabinet" },
                { name: "Drawer Unit", icon: "🗂️", color: "#A0522D", width: 100, height: 80, type: "cabinet" },
                { name: "Pantry Cabinet", icon: "🍱", color: "#8B4513", width: 100, height: 200, type: "cabinet" }
            ]
        }
    ],
    bedroom: [
        {
            category: "1️⃣ Room Layout Shapes",
            icon: "📐",
            items: [
                { name: "Square Room", icon: "⬜", color: "#E8E8E8", width: 240, height: 240, type: "shape" },
                { name: "Rectangle Room", icon: "▭", color: "#E8E8E8", width: 280, height: 200, type: "shape" },
                { name: "L-Shaped Room", icon: "🔲", color: "#E8E8E8", width: 240, height: 220, type: "shape" }
            ]
        },
        {
            category: "2️⃣ Beds & Mattresses",
            icon: "🛏️",
            items: [
                { name: "King Size Bed", icon: "👑", color: "#8B4513", width: 180, height: 200, type: "furniture" },
                { name: "Queen Size Bed", icon: "♕", color: "#A0522D", width: 150, height: 180, type: "furniture" },
                { name: "Double Bed", icon: "🛏️", color: "#D2691E", width: 140, height: 180, type: "furniture" },
                { name: "Single Bed", icon: "🛌", color: "#CD853F", width: 90, height: 180, type: "furniture" }
            ]
        },
        {
            category: "3️⃣ Wardrobes & Closets",
            icon: "🚪",
            colorCustomizable: true,
            items: [
                { name: "Sliding Door Wardrobe", icon: "🚪", color: "#8B4513", width: 220, height: 120, type: "cabinet" },
                { name: "Hinged Wardrobe", icon: "🗄️", color: "#A0522D", width: 180, height: 120, type: "cabinet" },
                { name: "Walk-in Closet", icon: "🏪", color: "#D2691E", width: 200, height: 160, type: "cabinet" },
                { name: "Chest of Drawers", icon: "🗂️", color: "#8B4513", width: 100, height: 120, type: "cabinet" }
            ]
        },
        {
            category: "4️⃣ Bedroom Furniture",
            icon: "🪑",
            items: [
                { name: "Nightstand (Pair)", icon: "🕯️", color: "#8B4513", width: 50, height: 50, type: "furniture" },
                { name: "Dressing Table", icon: "💄", color: "#A0522D", width: 120, height: 70, type: "furniture" },
                { name: "Study Table", icon: "📚", color: "#D2691E", width: 130, height: 70, type: "furniture" },
                { name: "Bedroom Chair", icon: "🪑", color: "#8B4513", width: 60, height: 60, type: "furniture" },
                { name: "TV Unit", icon: "📺", color: "#696969", width: 150, height: 60, type: "furniture" },
                { name: "Bookshelf", icon: "📚", color: "#8B4513", width: 100, height: 160, type: "furniture" }
            ]
        }
    ],
    bathroom: [
        {
            category: "1️⃣ Bathroom Layout",
            icon: "📐",
            items: [
                { name: "Standard Layout", icon: "▭", color: "#E8E8E8", width: 200, height: 180, type: "shape" },
                { name: "L-Shape Bathroom", icon: "🔲", color: "#E8E8E8", width: 220, height: 200, type: "shape" }
            ]
        },
        {
            category: "2️⃣ Bathroom Fixtures",
            icon: "🚽",
            items: [
                { name: "Western Toilet", icon: "🚽", color: "#FFFFFF", width: 60, height: 80, type: "fixture" },
                { name: "Wall Hung Toilet", icon: "🚽", color: "#FFFFFF", width: 55, height: 70, type: "fixture" },
                { name: "Wash Basin", icon: "🚰", color: "#FFFFFF", width: 80, height: 60, type: "fixture" },
                { name: "Shower Enclosure", icon: "🚿", color: "#C0C0C0", width: 90, height: 90, type: "fixture" },
                { name: "Bathtub", icon: "🛁", color: "#FFFFFF", width: 160, height: 80, type: "fixture" },
                { name: "Bidet", icon: "💧", color: "#FFFFFF", width: 50, height: 60, type: "fixture" }
            ]
        },
        {
            category: "3️⃣ Bathroom Storage",
            icon: "🗄️",
            colorCustomizable: true,
            items: [
                { name: "Vanity Cabinet", icon: "🗄️", color: "#8B4513", width: 110, height: 80, type: "cabinet" },
                { name: "Mirror Cabinet", icon: "🪞", color: "#A0522D", width: 90, height: 70, type: "cabinet" },
                { name: "Wall Shelves", icon: "📦", color: "#8B4513", width: 80, height: 50, type: "cabinet" },
                { name: "Linen Cabinet", icon: "🧺", color: "#A0522D", width: 70, height: 140, type: "cabinet" }
            ]
        }
    ],
    living: [
        {
            category: "1️⃣ Living Room Layouts",
            icon: "📐",
            items: [
                { name: "Open Plan Layout", icon: "⬜", color: "#E8E8E8", width: 300, height: 250, type: "shape" },
                { name: "L-Shaped Layout", icon: "🔲", color: "#E8E8E8", width: 280, height: 240, type: "shape" },
                { name: "U-Shaped Seating", icon: "⊔", color: "#E8E8E8", width: 260, height: 200, type: "shape" }
            ]
        },
        {
            category: "2️⃣ Seating Furniture",
            icon: "🛋️",
            items: [
                { name: "3-Seater Sofa", icon: "🛋️", color: "#8B4513", width: 200, height: 90, type: "furniture" },
                { name: "2-Seater Sofa", icon: "🛋️", color: "#A0522D", width: 150, height: 90, type: "furniture" },
                { name: "L-Shaped Sofa", icon: "🔲", color: "#8B4513", width: 220, height: 180, type: "furniture" },
                { name: "Recliner Chair", icon: "💺", color: "#D2691E", width: 80, height: 90, type: "furniture" },
                { name: "Accent Chair", icon: "🪑", color: "#CD853F", width: 70, height: 70, type: "furniture" },
                { name: "Ottoman/Pouf", icon: "🔲", color: "#A0522D", width: 60, height: 60, type: "furniture" }
            ]
        },
        {
            category: "3️⃣ Tables & Storage",
            icon: "☕",
            colorCustomizable: true,
            items: [
                { name: "Coffee Table", icon: "☕", color: "#8B4513", width: 130, height: 80, type: "furniture" },
                { name: "Side Table", icon: "🪑", color: "#A0522D", width: 50, height: 50, type: "furniture" },
                { name: "Console Table", icon: "🖼️", color: "#D2691E", width: 160, height: 50, type: "furniture" },
                { name: "TV Unit", icon: "📺", color: "#696969", width: 200, height: 60, type: "cabinet" },
                { name: "Display Cabinet", icon: "🏺", color: "#8B4513", width: 120, height: 160, type: "cabinet" },
                { name: "Bookshelf", icon: "📚", color: "#A0522D", width: 130, height: 170, type: "cabinet" }
            ]
        }
    ],
    study: [
        {
            category: "1️⃣ Study Room Layout",
            icon: "📐",
            items: [
                { name: "Standard Study", icon: "▭", color: "#E8E8E8", width: 240, height: 200, type: "shape" },
                { name: "L-Shaped Study", icon: "🔲", color: "#E8E8E8", width: 240, height: 220, type: "shape" }
            ]
        },
        {
            category: "2️⃣ Desks & Work Tables",
            icon: "📚",
            items: [
                { name: "L-Shaped Desk", icon: "🔲", color: "#8B4513", width: 200, height: 160, type: "furniture" },
                { name: "Straight Desk", icon: "▬", color: "#A0522D", width: 160, height: 80, type: "furniture" },
                { name: "U-Shaped Desk", icon: "⊔", color: "#D2691E", width: 220, height: 180, type: "furniture" },
                { name: "Compact Desk", icon: "▭", color: "#8B4513", width: 120, height: 70, type: "furniture" }
            ]
        },
        {
            category: "3️⃣ Storage & Shelving",
            icon: "📚",
            colorCustomizable: true,
            items: [
                { name: "Floor-to-Ceiling Bookshelf", icon: "📚", color: "#8B4513", width: 120, height: 200, type: "cabinet" },
                { name: "Filing Cabinet", icon: "🗄️", color: "#696969", width: 60, height: 110, type: "cabinet" },
                { name: "Drawer Unit", icon: "🗂️", color: "#A0522D", width: 60, height: 80, type: "cabinet" },
                { name: "Wall Shelves", icon: "📦", color: "#8B4513", width: 100, height: 60, type: "cabinet" },
                { name: "Display Cabinet", icon: "🏆", color: "#A0522D", width: 100, height: 140, type: "cabinet" }
            ]
        },
        {
            category: "4️⃣ Study Furniture",
            icon: "🪑",
            items: [
                { name: "Ergonomic Office Chair", icon: "💺", color: "#000000", width: 60, height: 70, type: "furniture" },
                { name: "Reading Chair", icon: "🪑", color: "#8B4513", width: 75, height: 80, type: "furniture" }
            ]
        }
    ]
};

// Material Database by Room Type
const materialDatabase = {
    kitchen: [
        {
            category: "Countertop Materials",
            icon: "🪨",
            materials: [
                { name: "Granite", image: "🪨", description: "Durable & heat resistant", price: "Premium" },
                { name: "Marble", image: "⚪", description: "Elegant & luxurious", price: "Luxury" },
                { name: "Quartz", image: "💎", description: "Non-porous & strong", price: "Premium" },
                { name: "Laminate", image: "📄", description: "Budget-friendly", price: "Economic" },
                { name: "Solid Surface", image: "🔲", description: "Seamless finish", price: "Mid-range" }
            ]
        },
        {
            category: "Cabinet Finish",
            icon: "🎨",
            materials: [
                { name: "High Gloss Acrylic", image: "✨", description: "Modern glossy finish" },
                { name: "Matt Finish", image: "▫️", description: "Contemporary matte" },
                { name: "Wood Veneer", image: "🌳", description: "Natural wood look" },
                { name: "PU Finish", image: "🎨", description: "Smooth polyurethane" },
                { name: "Membrane Finish", image: "📋", description: "Durable & stylish" }
            ]
        },
        {
            category: "Backsplash Tiles",
            icon: "🧱",
            materials: [
                { name: "Ceramic Tiles", image: "🟦", description: "Classic & affordable" },
                { name: "Glass Tiles", image: "💎", description: "Modern & reflective" },
                { name: "Subway Tiles", image: "▭", description: "Timeless design" },
                { name: "Mosaic", image: "🎨", description: "Decorative patterns" }
            ]
        },
        {
            category: "Flooring",
            icon: "⬛",
            materials: [
                { name: "Vitrified Tiles", image: "⬜", description: "Stain resistant" },
                { name: "Ceramic Tiles", image: "🟦", description: "Water resistant" },
                { name: "Wooden Flooring", image: "🌳", description: "Warm & natural" }
            ]
        }
    ],
    bedroom: [
        {
            category: "Wardrobe Materials",
            icon: "🚪",
            materials: [
                { name: "Plywood", image: "🌳", description: "Strong & durable" },
                { name: "MDF Board", image: "📦", description: "Smooth finish" },
                { name: "Particle Board", image: "🔲", description: "Budget option" },
                { name: "Solid Wood", image: "🪵", description: "Premium quality" }
            ]
        },
        {
            category: "Wardrobe Finish",
            icon: "🎨",
            materials: [
                { name: "Laminate", image: "📄", description: "Variety of colors" },
                { name: "Veneer", image: "🌳", description: "Natural wood look" },
                { name: "Acrylic/Glass", image: "✨", description: "Modern & sleek" },
                { name: "PU Paint", image: "🎨", description: "Smooth painted finish" }
            ]
        },
        {
            category: "Flooring",
            icon: "⬛",
            materials: [
                { name: "Wooden Flooring", image: "🌳", description: "Warm & cozy" },
                { name: "Laminate Flooring", image: "📄", description: "Wood look, easy maintenance" },
                { name: "Carpet", image: "🧶", description: "Soft & comfortable" },
                { name: "Vitrified Tiles", image: "⬜", description: "Easy to clean" }
            ]
        }
    ],
    bathroom: [
        {
            category: "Wall Tiles",
            icon: "🧱",
            materials: [
                { name: "Ceramic Tiles", image: "🟦", description: "Water resistant & durable" },
                { name: "Porcelain Tiles", image: "⬜", description: "High strength" },
                { name: "Mosaic Tiles", image: "🎨", description: "Decorative patterns" },
                { name: "Stone Tiles", image: "🪨", description: "Natural & elegant" }
            ]
        },
        {
            category: "Floor Tiles",
            icon: "⬛",
            materials: [
                { name: "Anti-slip Tiles", image: "⚠️", description: "Safety first" },
                { name: "Porcelain Tiles", image: "⬜", description: "Water resistant" },
                { name: "Marble", image: "💎", description: "Luxury finish" }
            ]
        },
        {
            category: "Vanity Materials",
            icon: "🗄️",
            materials: [
                { name: "Waterproof Ply", image: "💧", description: "Moisture resistant" },
                { name: "PVC Cabinet", image: "📦", description: "100% waterproof" },
                { name: "Solid Wood", image: "🪵", description: "With waterproof coating" }
            ]
        },
        {
            category: "Countertop",
            icon: "🪨",
            materials: [
                { name: "Granite", image: "🪨", description: "Water resistant" },
                { name: "Marble", image: "⚪", description: "Elegant look" },
                { name: "Quartz", image: "💎", description: "Non-porous" }
            ]
        }
    ],
    living: [
        {
            category: "Furniture Materials",
            icon: "🛋️",
            materials: [
                { name: "Solid Wood", image: "🪵", description: "Premium & durable" },
                { name: "Engineered Wood", image: "📦", description: "Cost-effective" },
                { name: "Metal Frame", image: "⚙️", description: "Modern industrial" }
            ]
        },
        {
            category: "Upholstery",
            icon: "🧵",
            materials: [
                { name: "Fabric", image: "🧶", description: "Comfortable & breathable" },
                { name: "Leather", image: "🟤", description: "Luxury & durable" },
                { name: "Leatherette", image: "⬛", description: "Easy to clean" },
                { name: "Velvet", image: "✨", description: "Plush & elegant" }
            ]
        },
        {
            category: "Flooring",
            icon: "⬛",
            materials: [
                { name: "Wooden Flooring", image: "🌳", description: "Classic elegance" },
                { name: "Marble", image: "💎", description: "Luxury finish" },
                { name: "Vitrified Tiles", image: "⬜", description: "Easy maintenance" }
            ]
        }
    ],
    study: [
        {
            category: "Desk & Storage Materials",
            icon: "📚",
            materials: [
                { name: "Solid Wood", image: "🪵", description: "Premium quality" },
                { name: "Plywood", image: "🌳", description: "Strong & stable" },
                { name: "MDF/Particle Board", image: "📦", description: "Budget-friendly" }
            ]
        },
        {
            category: "Finish Options",
            icon: "🎨",
            materials: [
                { name: "Laminate", image: "📄", description: "Variety of designs" },
                { name: "Veneer", image: "🌳", description: "Natural wood grain" },
                { name: "Paint Finish", image: "🎨", description: "Custom colors" }
            ]
        },
        {
            category: "Flooring",
            icon: "⬛",
            materials: [
                { name: "Wooden Flooring", image: "🌳", description: "Professional look" },
                { name: "Carpet Tiles", image: "🧶", description: "Noise reduction" },
                { name: "Vinyl Flooring", image: "📄", description: "Easy maintenance" }
            ]
        }
    ]
};

// Color palette for customization
const colorPalettes = {
    wood: ["#8B4513", "#A0522D", "#D2691E", "#CD853F", "#DEB887", "#F4A460"],
    neutral: ["#FFFFFF", "#F5F5F5", "#E0E0E0", "#C0C0C0", "#808080", "#696969"],
    vibrant: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F"],
    dark: ["#000000", "#2C3E50", "#34495E", "#2F4F4F", "#36454F", "#3E2723"],
    custom: []
};

// Initialize designer
document.addEventListener('DOMContentLoaded', function() {
    selectRoom('kitchen');
    updateCanvasSize();
});

// Select room and load objects
function selectRoom(room) {
    currentRoom = room;
    
    // Update active button
    document.querySelectorAll('.room-btn').forEach(btn => btn.classList.remove('active'));
    event.target.closest('.room-btn').classList.add('active');
    
    // Update title
    const roomIcons = {
        kitchen: 'utensils',
        bedroom: 'bed',
        bathroom: 'bath',
        living: 'couch',
        study: 'book'
    };
    const roomTitles = {
        kitchen: 'Kitchen',
        bedroom: 'Bedroom',
        bathroom: 'Bathroom',
        living: 'Living Room',
        study: 'Study Room'
    };
    
    document.getElementById('roomTitle').innerHTML = `<i class="fas fa-${roomIcons[room]}"></i> ${roomTitles[room]} Design`;
    
    // Load object library for this room
    loadObjectLibrary(room);
}

// Load object library
function loadObjectLibrary(room) {
    const container = document.getElementById('libraryCategories');
    container.innerHTML = '';
    
    const library = objectLibrary[room] || [];
    
    library.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'library-category'; // Remove 'collapsed' - show open by default
        
        const colorableClass = category.colorCustomizable ? 'colorable' : '';
        const colorableNote = category.colorCustomizable ? ' <small style="color: var(--accent-color);">🎨 Color Customizable</small>' : '';
        
        let html = `
            <div class="category-header ${colorableClass}" onclick="toggleCategory(this)">
                <span><i class="fas fa-chevron-down"></i> ${category.icon} ${category.category}${colorableNote}</span>
                <span class="item-count">${category.items.length} items</span>
            </div>
            <div class="category-items">
        `;
        
        category.items.forEach((item, index) => {
            const colorable = category.colorCustomizable ? 'true' : 'false';
            html += `
                <div class="library-item" draggable="true" ondragstart="dragStart(event)" 
                     data-item='${JSON.stringify(item)}' data-colorable="${colorable}">
                    <div class="item-icon" style="background: ${item.color}">${item.icon}</div>
                    <div class="item-name">${item.name}</div>
                </div>
            `;
        });
        
        html += '</div>';
        categoryDiv.innerHTML = html;
        container.appendChild(categoryDiv);
    });
}

// Toggle category expansion
function toggleCategory(header) {
    const category = header.parentElement;
    category.classList.toggle('collapsed');
    const icon = header.querySelector('i');
    icon.classList.toggle('fa-chevron-down');
    icon.classList.toggle('fa-chevron-right');
}

// Drag and Drop Functions
function dragStart(event) {
    const itemData = event.target.getAttribute('data-item');
    event.dataTransfer.setData('item', itemData);
    event.target.classList.add('dragging');
}

function allowDrop(event) {
    event.preventDefault();
}

function drop(event) {
    event.preventDefault();
    const itemData = JSON.parse(event.dataTransfer.getData('item'));
    
    // Get canvas position
    const canvas = document.getElementById('designCanvas');
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Create new item on canvas
    createCanvasItem(itemData, x, y);
    
    // Remove dragging class
    document.querySelectorAll('.dragging').forEach(el => el.classList.remove('dragging'));
}

// Create item on canvas
function createCanvasItem(itemData, x, y) {
    const item = {
        id: ++itemIdCounter,
        ...itemData,
        x: x,
        y: y,
        rotation: 0
    };
    
    placedItems.push(item);
    renderCanvasItems();
}

// Render all canvas items
function renderCanvasItems() {
    const container = document.getElementById('canvasItems');
    container.innerHTML = '';
    
    if (placedItems.length > 0) {
        document.querySelector('.canvas-placeholder').style.display = 'none';
    }
    
    placedItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'canvas-item';
        div.id = `item-${item.id}`;
        div.style.left = item.x + 'px';
        div.style.top = item.y + 'px';
        div.style.width = item.width + 'px';
        div.style.height = item.height + 'px';
        div.style.background = item.color;
        div.style.transform = `rotate(${item.rotation}deg)`;
        div.innerHTML = `
            <div class="item-content">${item.icon}</div>
            <div class="item-label">${item.name}</div>
        `;
        
        div.onclick = () => openCustomizer(item.id);
        div.draggable = true;
        div.ondragstart = (e) => repositionStart(e, item.id);
        
        container.appendChild(div);
    });
}

// Reposition existing item
function repositionStart(event, itemId) {
    event.dataTransfer.setData('reposition', itemId);
}

// Update canvas size
function updateCanvasSize() {
    const width = document.getElementById('canvasWidth').value;
    const height = document.getElementById('canvasHeight').value;
    const canvas = document.getElementById('designCanvas');
    
    // Calculate pixels (assuming 40px = 1ft for scale)
    const widthPx = width * 40;
    const heightPx = height * 40;
    
    canvas.style.width = widthPx + 'px';
    canvas.style.height = heightPx + 'px';
}

// Clear canvas
function clearCanvas() {
    if (confirm('Are you sure you want to clear all items?')) {
        placedItems = [];
        renderCanvasItems();
        document.querySelector('.canvas-placeholder').style.display = 'flex';
    }
}

// Undo last item
function undoLast() {
    if (placedItems.length > 0) {
        placedItems.pop();
        renderCanvasItems();
        if (placedItems.length === 0) {
            document.querySelector('.canvas-placeholder').style.display = 'flex';
        }
    }
}

// Open customizer for item
function openCustomizer(itemId) {
    const item = placedItems.find(i => i.id === itemId);
    if (!item) return;
    
    selectedItem = item;
    
    // Update modal
    document.getElementById('itemName').textContent = item.name;
    document.getElementById('itemPreview').innerHTML = `<div style="font-size: 4rem; color: ${item.color}">${item.icon}</div>`;
    
    // Load color palette
    loadColorPalette(item.color);
    
    // Set sliders
    document.getElementById('widthSlider').value = item.width;
    document.getElementById('heightSlider').value = item.height;
    document.getElementById('widthValue').textContent = item.width;
    document.getElementById('heightValue').textContent = item.height;
    document.getElementById('rotationSlider').value = item.rotation;
    document.getElementById('rotationValue').textContent = item.rotation + '°';
    
    // Show modal
    document.getElementById('customizerModal').style.display = 'block';
}

// Load color palette
function loadColorPalette(currentColor) {
    const container = document.getElementById('colorPalette');
    container.innerHTML = '';
    
    // Combine all color palettes
    const allColors = [...colorPalettes.wood, ...colorPalettes.neutral, ...colorPalettes.vibrant, ...colorPalettes.dark];
    
    allColors.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.background = color;
        if (color === currentColor) swatch.classList.add('selected');
        swatch.onclick = () => selectColor(color);
        container.appendChild(swatch);
    });
}

// Select color
function selectColor(color) {
    if (selectedItem) {
        selectedItem.color = color;
        document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
        event.target.classList.add('selected');
        document.getElementById('itemPreview').innerHTML = `<div style="font-size: 4rem; color: ${color}">${selectedItem.icon}</div>`;
    }
}

// Apply custom color
function applyCustomColor(color) {
    if (selectedItem) {
        selectedItem.color = color;
        document.getElementById('itemPreview').innerHTML = `<div style="font-size: 4rem; color: ${color}">${selectedItem.icon}</div>`;
    }
}

// Update item size
function updateItemSize() {
    if (selectedItem) {
        selectedItem.width = parseInt(document.getElementById('widthSlider').value);
        selectedItem.height = parseInt(document.getElementById('heightSlider').value);
        document.getElementById('widthValue').textContent = selectedItem.width;
        document.getElementById('heightValue').textContent = selectedItem.height;
    }
}

// Update item rotation
function updateItemRotation(degrees) {
    if (selectedItem) {
        selectedItem.rotation = parseInt(degrees);
        document.getElementById('rotationValue').textContent = degrees + '°';
    }
}

// Apply customization
function applyCustomization() {
    renderCanvasItems();
    closeCustomizer();
}

// Delete current item
function deleteCurrentItem() {
    if (selectedItem && confirm('Delete this item?')) {
        placedItems = placedItems.filter(i => i.id !== selectedItem.id);
        renderCanvasItems();
        closeCustomizer();
        if (placedItems.length === 0) {
            document.querySelector('.canvas-placeholder').style.display = 'flex';
        }
    }
}

// Close customizer
function closeCustomizer() {
    document.getElementById('customizerModal').style.display = 'none';
    selectedItem = null;
}

// Search library
function searchLibrary(query) {
    const items = document.querySelectorAll('.library-item');
    items.forEach(item => {
        const name = item.querySelector('.item-name').textContent.toLowerCase();
        if (name.includes(query.toLowerCase())) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Save design
function saveDesign() {
    if (placedItems.length === 0) {
        alert('Please add some items to your design first!');
        return;
    }
    
    const designData = {
        room: currentRoom,
        dimensions: {
            width: document.getElementById('canvasWidth').value,
            height: document.getElementById('canvasHeight').value
        },
        items: placedItems
    };
    
    localStorage.setItem('savedDesign', JSON.stringify(designData));
    alert('✅ Design saved successfully!');
}

// Get quote
function getQuote() {
    if (placedItems.length === 0) {
        alert('Please add some items to your design first!');
        return;
    }
    
    const config = loadConfig();
    const roomNames = {
        kitchen: 'Kitchen',
        bedroom: 'Bedroom',
        bathroom: 'Bathroom',
        living: 'Living Room',
        study: 'Study Room'
    };
    
    let message = `Hi! I've designed a ${roomNames[currentRoom]} and would like a quote.\n\n`;
    message += `Room Size: ${document.getElementById('canvasWidth').value}ft × ${document.getElementById('canvasHeight').value}ft\n\n`;
    message += `Items in Design:\n`;
    message += `━━━━━━━━━━━━━━━\n`;
    
    placedItems.forEach((item, index) => {
        message += `\n${index + 1}. ${item.name}`;
        message += `\n   Size: ${item.width}px × ${item.height}px`;
        message += `\n   Color: ${item.color}`;
    });
    
    message += `\n\nTotal Items: ${placedItems.length}`;
    message += `\n\nPlease provide a detailed quote with timeline.`;
    
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Material Selection Functions
function openMaterialSelector() {
    const modal = document.getElementById('materialModal');
    loadMaterials();
    modal.style.display = 'block';
}

function closeMaterialSelector() {
    document.getElementById('materialModal').style.display = 'none';
}

function loadMaterials() {
    const container = document.getElementById('materialsGrid');
    container.innerHTML = '';
    
    const materials = materialDatabase[currentRoom] || [];
    
    materials.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'material-category';
        
        let html = `
            <h3 class="material-category-title">
                ${category.icon} ${category.category}
            </h3>
            <div class="material-options">
        `;
        
        category.materials.forEach((material, index) => {
            const isSelected = selectedMaterials[category.category] === material.name;
            html += `
                <div class="material-card ${isSelected ? 'selected' : ''}" 
                     onclick="selectMaterial('${category.category}', '${material.name}', this)">
                    <div class="material-icon">${material.image}</div>
                    <div class="material-info">
                        <strong>${material.name}</strong>
                        <p>${material.description}</p>
                        ${material.price ? `<span class="material-price">${material.price}</span>` : ''}
                    </div>
                    <div class="material-check">✓</div>
                </div>
            `;
        });
        
        html += '</div>';
        categoryDiv.innerHTML = html;
        container.appendChild(categoryDiv);
    });
}

function selectMaterial(category, materialName, element) {
    // Deselect all in this category
    const parent = element.parentElement;
    parent.querySelectorAll('.material-card').forEach(card => card.classList.remove('selected'));
    
    // Select this one
    element.classList.add('selected');
    selectedMaterials[category] = materialName;
}

function applyMaterials() {
    closeMaterialSelector();
    // Materials are already saved in selectedMaterials object
}

// Update getQuote to include materials
function getQuote() {
    if (placedItems.length === 0) {
        alert('Please add some items to your design first!');
        return;
    }
    
    const config = loadConfig();
    const roomNames = {
        kitchen: 'Kitchen',
        bedroom: 'Bedroom',
        bathroom: 'Bathroom',
        living: 'Living Room',
        study: 'Study Room'
    };
    
    let message = `Hi! I've designed a ${roomNames[currentRoom]} and would like a quote.\n\n`;
    message += `🏠 Room Size: ${document.getElementById('canvasWidth').value}ft × ${document.getElementById('canvasHeight').value}ft\n\n`;
    
    // Add placed items
    message += `📦 Items in Design:\n`;
    message += `━━━━━━━━━━━━━━━\n`;
    
    const itemsByCategory = {};
    placedItems.forEach(item => {
        const category = item.type || 'other';
        if (!itemsByCategory[category]) itemsByCategory[category] = [];
        itemsByCategory[category].push(item);
    });
    
    Object.entries(itemsByCategory).forEach(([category, items]) => {
        message += `\n${category.toUpperCase()}:\n`;
        items.forEach((item, index) => {
            message += `  ${index + 1}. ${item.name} - Color: ${item.color}\n`;
        });
    });
    
    message += `\n✅ Total Items: ${placedItems.length}\n`;
    
    // Add materials if selected
    if (Object.keys(selectedMaterials).length > 0) {
        message += `\n🎨 Selected Materials:\n`;
        message += `━━━━━━━━━━━━━━━\n`;
        Object.entries(selectedMaterials).forEach(([category, material]) => {
            message += `${category}: ${material}\n`;
        });
    }
    
    message += `\n💬 Please provide a detailed quote with:\n`;
    message += `- Item-wise pricing\n`;
    message += `- Material costs\n`;
    message += `- Installation charges\n`;
    message += `- Timeline for completion\n`;
    
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Scroll to designer section
function scrollToDesigner() {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
}
