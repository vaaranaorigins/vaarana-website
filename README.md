# Vaarana Origins E-Commerce Website

A beautiful, modern e-commerce website for handcrafted wooden art pieces with WhatsApp integration, Instagram integration, admin panel, and payment gateway support.

## 🌟 Features

- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ✅ **WhatsApp Integration** - Direct customer inquiries via WhatsApp
- ✅ **Instagram Integration** - Link to your Instagram profile
- ✅ **Admin Panel** - Easy-to-use interface for managing settings and products
- ✅ **Payment Gateway** - Razorpay integration for online payments
- ✅ **Product Gallery** - Beautiful showcase of your products
- ✅ **Image Management** - Support for local and online images
- ✅ **No Database Required** - Uses browser localStorage for simplicity

## 📁 File Structure

```
vaarana-origins/
├── index.html              # Main website homepage
├── admin.html              # Admin panel
├── styles.css              # Main website styles
├── admin-styles.css        # Admin panel styles
├── script.js               # Main website functionality
├── admin-script.js         # Admin panel functionality
├── config.js               # Configuration file
├── images/                 # Product images folder (create this)
│   ├── product1.jpg
│   ├── product2.jpg
│   └── ...
└── README.md              # This file
```

## 🚀 Quick Start Guide

### Step 1: Setup Your Files

1. Download all the files to a folder on your computer
2. Create an `images` folder in the same directory
3. Add your product images to the `images` folder

### Step 2: Configure Your Settings

1. Open `admin.html` in your web browser
2. Update the following settings:
   - **WhatsApp Number**: Enter your number with country code (e.g., 919876543210)
   - **Instagram URL**: Your Instagram profile URL
   - **Razorpay Key**: Your Razorpay API key (optional, see Payment Setup below)

### Step 3: Add Your Products

1. In the admin panel, click "Add New Product"
2. Fill in product details:
   - Product Name
   - Description
   - Price (e.g., ₹45,000)
   - Category
   - Image URL or local path (e.g., images/product1.jpg)
3. Click "Save Product"

### Step 4: Upload Product Images

**Option 1: Use Image Hosting (Recommended for beginners)**
- Upload images to [Imgur](https://imgur.com) or [ImgBB](https://imgbb.com)
- Copy the direct image URL
- Paste in the "Image URL" field in admin panel

**Option 2: Local Images**
- Place images in the `images` folder
- Reference as: `images/product1.jpg`

## 💳 Payment Gateway Setup (Razorpay)

### Step 1: Create Razorpay Account

1. Go to [Razorpay.com](https://razorpay.com)
2. Sign up for a free account
3. Complete KYC verification for live payments

### Step 2: Get API Keys

1. Login to Razorpay Dashboard
2. Go to Settings → API Keys
3. Generate API keys
4. Copy the **Key ID** (starts with rzp_test_ or rzp_live_)

### Step 3: Add to Website

1. Open admin panel (`admin.html`)
2. Paste your Razorpay Key ID in the "Razorpay Key" field
3. Click "Update Razorpay Key"

### Testing Payments

- Use test key (rzp_test_xxx) for testing
- Switch to live key (rzp_live_xxx) for real payments
- Razorpay provides test card numbers for testing

## 🌐 Hosting Options

### Option 1: Netlify (FREE - Recommended)

**Steps:**
1. Create account at [Netlify.com](https://netlify.com)
2. Drag and drop your website folder
3. Your site will be live instantly!
4. Custom domain available

**Pros:**
- Completely free
- Automatic HTTPS
- Fast CDN
- Easy updates

### Option 2: GitHub Pages (FREE)

**Steps:**
1. Create account at [GitHub.com](https://github.com)
2. Create new repository
3. Upload all files
4. Go to Settings → Pages
5. Enable GitHub Pages
6. Your site: `username.github.io/repository-name`

**Pros:**
- Free forever
- Version control
- Easy to update

### Option 3: Vercel (FREE)

**Steps:**
1. Create account at [Vercel.com](https://vercel.com)
2. Import your project
3. Deploy with one click
4. Custom domain available

**Pros:**
- Very fast
- Free SSL
- Automatic deployments

### Option 4: Traditional Hosting (Paid)

Popular options:
- **Hostinger** - ₹149/month
- **Bluehost** - ₹199/month
- **SiteGround** - ₹599/month

**Steps:**
1. Purchase hosting plan
2. Upload files via FTP or File Manager
3. Point domain to hosting

## 📱 Using Your Website

### Customer Experience

1. Customers browse your product gallery
2. Click on products to view details
3. Click "Inquire on WhatsApp" to ask questions
4. Click "Buy Now" to pay via Razorpay
5. Follow you on Instagram

### Admin Tasks

1. Open `admin.html` to manage your site
2. Update WhatsApp number anytime
3. Add/edit/delete products
4. Change payment settings
5. Update Instagram link

## 🔧 Customization

### Changing Colors

Edit `styles.css` and modify these variables:

```css
:root {
    --primary-color: #8B4513;      /* Main brown color */
    --secondary-color: #D2691E;    /* Secondary brown */
    --accent-color: #CD853F;       /* Accent color */
}
```

### Changing Logo/Branding

Edit `index.html` and find:

```html
<h1>Vaarana Origins</h1>
<p class="tagline">Handcrafted Wooden Artistry</p>
```

### Adding More Categories

Edit `admin.html` and add options to:

```html
<select id="productCategory">
    <option value="Tables">Tables</option>
    <option value="YourNewCategory">Your New Category</option>
</select>
```

## 📞 Support & Contact

For questions about:
- **Website Issues**: Check browser console for errors
- **Hosting**: Contact your hosting provider
- **Razorpay**: Visit [Razorpay Support](https://razorpay.com/support)
- **Design Changes**: Modify CSS files

## ⚠️ Important Notes

1. **Browser Storage**: Settings are saved in browser localStorage
   - Clearing browser data will reset settings
   - Each browser stores separately
   - Use same browser for admin panel

2. **Image Recommendations**:
   - Use high-quality images (at least 800x600px)
   - Keep file sizes under 500KB for fast loading
   - Use JPG format for photos

3. **WhatsApp Format**:
   - Include country code (e.g., 91 for India)
   - No spaces, dashes, or + symbol
   - Example: 919876543210

4. **Security**:
   - Never share Razorpay Secret Key
   - Only use Key ID on website
   - Keep admin panel link private

## 🎯 Next Steps

1. ✅ Add all your product images
2. ✅ Update all products in admin panel
3. ✅ Test WhatsApp integration
4. ✅ Setup Razorpay (optional)
5. ✅ Choose hosting platform
6. ✅ Upload website
7. ✅ Share your website link!

## 📊 Features Checklist

- [x] Responsive design
- [x] Product gallery
- [x] WhatsApp integration
- [x] Instagram integration
- [x] Admin panel
- [x] Product management
- [x] Image support
- [x] Payment gateway
- [x] Mobile-friendly
- [x] Modern UI/UX

## 💡 Tips for Success

1. **High-Quality Photos**: Use professional product photography
2. **Detailed Descriptions**: Write compelling product descriptions
3. **Competitive Pricing**: Research market prices
4. **Quick Responses**: Reply to WhatsApp inquiries promptly
5. **Social Media**: Post regularly on Instagram
6. **SEO**: Add your products with good descriptions
7. **Mobile Testing**: Always test on mobile devices

## 🔄 Updating Your Website

### Method 1: Via Hosting Dashboard
1. Login to your hosting
2. Use File Manager
3. Upload changed files

### Method 2: Via FTP
1. Connect via FTP client (FileZilla)
2. Upload modified files
3. Changes appear immediately

### Method 3: GitHub/Netlify/Vercel
1. Update files in repository
2. Push changes
3. Automatic deployment

## 📈 Growing Your Business

1. **Marketing**:
   - Share website on social media
   - Run Instagram ads
   - Use WhatsApp Business features
   - Get customer reviews

2. **Analytics**:
   - Add Google Analytics
   - Track visitor behavior
   - Monitor popular products

3. **Expansion**:
   - Add more products
   - Offer custom designs
   - Create product bundles
   - Add customer testimonials

---

**Built with ❤️ for Vaarana Origins**

Need help? Feel free to reach out via WhatsApp or Instagram!
