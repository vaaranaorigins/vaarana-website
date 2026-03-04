// Configuration file - Edit these values in admin panel
const CONFIG = {
    whatsappNumber: "919876543210", // Default WhatsApp number (include country code without +)
    instagramUrl: "https://www.instagram.com/vaaranaorigins.byadvis",
    razorpayKeyId: "YOUR_RAZORPAY_KEY_ID", // Add your Razorpay key here
    
    categories: [
        "Tables",
        "Shelving",
        "Lighting",
        "Decor",
        "Seating"
    ],
    
    // Customization options
    availableColors: [
        { name: "Natural Wood", hex: "#D2691E", default: true },
        { name: "Dark Walnut", hex: "#5C4033" },
        { name: "Light Oak", hex: "#C19A6B" },
        { name: "Cherry", hex: "#9A463D" },
        { name: "Ebony", hex: "#555D50" },
        { name: "Teak", hex: "#B8860B" }
    ],
    
    availableSizes: [
        { name: "Small", diameter: "12 inch", default: false },
        { name: "Medium", diameter: "18 inch", default: true },
        { name: "Large", diameter: "24 inch", default: false },
        { name: "X-Large", diameter: "30 inch", default: false },
        { name: "XX-Large", diameter: "36 inch", default: false }
    ],
    
    products: [
        {
            id: 1,
            name: "Live Edge Coffee Table with Glass Top",
            description: "Stunning coffee table featuring natural live edges and beautiful wood grain patterns. The glass top protects the wood while showcasing its organic beauty. Features epoxy resin inlay that highlights the natural contours.",
            price: "₹45,000",
            image: "images/product1.jpg",
            category: "Tables"
        },
        {
            id: 2,
            name: "Organic Shape Coffee Table",
            description: "Minimalist coffee table with smooth organic curves and natural wood finish. Perfect for modern living spaces. Features hairpin legs and maintains the wood's natural edge.",
            price: "₹35,000",
            image: "images/product2.jpg",
            category: "Tables"
        },
        {
            id: 3,
            name: "Tree Trunk Wall Shelving System",
            description: "Unique wall-mounted shelving unit using an actual tree trunk as the central support. Multiple live-edge shelves create a natural, rustic display solution.",
            price: "₹55,000",
            image: "images/product3.jpg",
            category: "Shelving"
        },
        {
            id: 4,
            name: "Live Edge Console Table",
            description: "Elegant console table with natural live edges and modern black metal legs. Features distinctive wood grain and resin details. Perfect for entryways or behind sofas.",
            price: "₹38,000",
            image: "images/product4.jpg",
            category: "Tables"
        },
        {
            id: 5,
            name: "Wood Slice Wall Art Collection",
            description: "Artistic arrangement of various sized wood cross-sections creating a stunning wall feature. Each piece shows unique growth rings and natural patterns. Includes ambient pendant lighting.",
            price: "₹42,000",
            image: "images/product5.jpg",
            category: "Decor"
        },
        {
            id: 6,
            name: "Driftwood Pendant Light Fixture",
            description: "Rustic chandelier featuring a natural driftwood beam with multiple Edison bulb pendants. Creates warm ambient lighting with a natural aesthetic.",
            price: "₹28,000",
            image: "images/product6.jpg",
            category: "Lighting"
        },
        {
            id: 7,
            name: "Sculptural Console Table",
            description: "Artistic console table with flowing organic forms. Features natural wood grain, burl details, and smooth polished finish. A true statement piece.",
            price: "₹48,000",
            image: "images/product7.jpg",
            category: "Tables"
        },
        {
            id: 8,
            name: "Tree Trunk Planter Base",
            description: "Large natural tree trunk section transformed into a dramatic planter base. Perfect for indoor tropical plants. Features natural bark texture and organic form.",
            price: "₹32,000",
            image: "images/product8.jpg",
            category: "Decor"
        }
    ]
};

// Save config to localStorage
function saveConfig() {
    localStorage.setItem('siteConfig', JSON.stringify(CONFIG));
}

// Load config from localStorage
function loadConfig() {
    const savedConfig = localStorage.getItem('siteConfig');
    if (savedConfig) {
        const parsed = JSON.parse(savedConfig);
        Object.assign(CONFIG, parsed);
    }
    return CONFIG;
}

// Initialize config
loadConfig();
