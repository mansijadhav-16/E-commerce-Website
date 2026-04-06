# 🖨️ Printora — Custom T-Shirt & Jersey Printing Website

> *"Designed to Impress. Built to Convert."*

A fully responsive **E-commerce website** for a real custom sportswear printing business — **Printora**, based in Kalwa, Thane. Built with **Flask** + pure **HTML/CSS/JavaScript**, it features a live 5-step order customizer with SVG product mockups, WhatsApp-integrated buying, a cart system, animated gallery, customer reviews, and full SEO Schema markup — all without any database or login required.

---

## 🌟 Features

### 🛒 Product Catalog
- **8 products** across 5 categories — T-Shirts, Jerseys, Shorts, Sando, Zipper Hoodie
- Category filter tabs (All / T-Shirts / Jersey / Shorts / Sando / Zipper)
- Product cards with **badges** (Bestseller, Popular, Hot, etc.)
- **Quick View float panel** — hover to preview product details without leaving the page
- **Add to Cart** with persistent localStorage cart (`printora_cart_v1`)
- **Buy Now via WhatsApp** — clicking buy redirects to a pre-filled WhatsApp message

### 🎨 5-Step Order Customizer
A fully interactive wizard on the `/customize` page:

| Step | What the User Does |
|------|--------------------|
| 01 — Product | Select product type (Cotton T-Shirt, Sports Jersey, etc.) |
| 02 — Color | Pick from 10 color options (White, Black, Red, Navy Blue, etc.) |
| 03 — Quantity | Enter how many pieces needed |
| 04 — Design | Upload front & back design images |
| 05 — Order | Fill in name, phone, email, city + submit |

- **Live SVG mockup** — product silhouette recolors in real-time as color is selected
- **Front/Back toggle** — switch between front and back design view
- **Design overlay** — uploaded image appears on the product mockup instantly
- **Progress bar** — shows "Step X of 5" with animated fill
- Form submitted to `/api/customize` → saved to `data/records/orders.json`

### 🛍️ Cart System
- **localStorage-based cart** — persists across page refreshes
- Add, update quantity (+/-), and remove items
- Cart drawer slides in from the side
- Cart icon shows live item count badge
- Counter animation bumps the icon on add

### 🎠 Homepage Sections
- **Animated Loader** — letter-by-letter brand name reveal on page load
- **Hero Section** — staggered entrance animations, spotlight follows mouse, floating particle field
- **Stats Counter** — animated counting numbers (5000+ Projects, 500+ Customers, 9+ Years, 5.0 Rating)
- **Services Section** — highlights core offerings
- **Featured Projects** — showcase gallery cards
- **Customer Reviews** — 5-star review cards with scroll reveal
- **Newsletter Signup** — email capture → saved to `newsletter.json`
- **Scroll Progress Bar** — thin red bar at top of page tracks reading progress

### 🖼️ Gallery Page
- Masonry-style **photo grid** with varied card sizes (huge, wide, tall, normal)
- **Filter buttons** — All Work / Sports Jerseys / Custom T-Shirts / Behind the Scenes
- Click-to-expand **lightbox modal** for full-size image view
- Categories: sports, tshirts, behind-the-scenes

### 📖 About Page
- Brand story & mission statement
- **Stats grid** — 5000+ Projects, 500+ Customers, 9+ Years, 5.0 Google Rating
- Why Choose Us section

### 📞 Contact Page
- Phone, WhatsApp, and Email contact details (all from `config.py`)
- Store address + business hours
- **Embedded Google Maps** iframe
- **Get Directions** button linking to Google Maps
- Contact form → saved to `contacts.json`

### 📡 Backend APIs
All form submissions are handled by Flask and stored as JSON files:

| Endpoint | Method | Saves To |
|----------|--------|----------|
| `/api/customize` | POST | `orders.json` |
| `/api/review` | POST | `reviews.json` |
| `/api/newsletter` | POST | `newsletter.json` |
| `/api/contact` | POST | `contacts.json` |
| `/api/buy/<product_id>` | GET | Redirects to WhatsApp |
| `/api/products` | GET | Returns product list (JSON) |

### 🔍 SEO & Performance
- **Schema.org JSON-LD** markup for `LocalBusiness` on every page
- Dynamic `<title>` and `<meta description>` per page from `config.py`
- SEO keywords for local search (t-shirt printing Thane, jersey printing near me)
- Aggregate rating schema (5.0 / 120 reviews)
- `Cache-Control: no-cache` headers for fresh content on every visit
- Google Fonts preconnect for faster font loading

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python, Flask |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Templating | Jinja2 (Flask templates) |
| Data Storage | JSON files (no database needed) |
| Fonts | Bebas Neue, Outfit (Google Fonts) |
| Icons | Font Awesome (via CDN) |
| Animations | Custom CSS + JS (no libraries) |
| SEO | Schema.org JSON-LD structured data |

---

## 📁 Project Structure

```
E-commerce website/
│
├── app.py                    # Flask app — all routes & API endpoints
├── config.py                 # Business details, paths, SEO metadata
│
├── data/
│   ├── products.py           # Product catalog (PRODUCTS list + CATEGORIES)
│   └── records/
│       ├── orders.json       # Saved customization orders
│       ├── reviews.json      # Customer review submissions
│       ├── newsletter.json   # Newsletter signups
│       └── contacts.json     # Contact form submissions
│
├── uploads/                  # Uploaded design files (front/back)
│
├── assets/                   # Product images, logo, hero visuals
│   ├── logo.png
│   ├── printora_logo.png
│   ├── hero_tshirt.png
│   ├── hero_jersey.png
│   ├── project_cricket.png
│   ├── about-machine.png
│   ├── about-tshirts.png
│   ├── model_front.png
│   ├── model_back.png
│   └── sample1–10.jpg        # Gallery sample images
│
├── css/
│   ├── style.css             # Global base styles
│   ├── navbar.css            # Navbar + mobile menu
│   ├── loader.css            # Page loader animation
│   ├── homepage.css          # Hero, stats, reviews, newsletter
│   ├── products.css          # Product cards, cart drawer, quick view
│   ├── customize.css         # 5-step wizard, SVG mockup, color picker
│   ├── gallery.css           # Masonry grid, filters, lightbox
│   ├── about.css             # About page layout
│   └── contact.css           # Contact cards, map section
│
├── js/
│   ├── main.js               # Homepage animations, navbar, hero FX
│   ├── animations.js         # Scroll progress, counter, cart system, quick view
│   ├── customize.js          # 5-step wizard, live SVG mockup, color sync
│   └── loader.js             # Page loader logic
│
├── pages/
│   ├── products.html         # Product catalog page
│   ├── customize.html        # 5-step customizer
│   ├── gallery.html          # Photo gallery with filters
│   ├── about.html            # About us page
│   └── contact.html          # Contact + map page
│
└── index.html                # Homepage
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.8+
- pip

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/printora-ecommerce.git
cd printora-ecommerce
```

### 2. Install Dependencies

```bash
pip install flask
```

### 3. Configure Your Business Details

Edit `config.py` with your real information:

```python
class Config:
    BUSINESS_NAME    = "Printora"
    PHONE_NUMBER     = "+91 98765 43210"
    WHATSAPP_NUMBER  = "919876543210"   # No +, spaces, or dashes
    EMAIL_ADDRESS    = "hello@printora.in"
    ADDRESS          = "Shop No. X, Kalwa, Thane - 400605"

    INSTAGRAM_URL    = "https://instagram.com/your_handle"
    FACEBOOK_URL     = "https://facebook.com/your_page"

    MAPS_URL         = "https://maps.google.com/?q=your+address"
    MAPS_EMBED_URL   = "https://www.google.com/maps/embed?pb=..."
```

### 4. Run the App

```bash
python app.py
```

Visit `http://127.0.0.1:5000` in your browser.

---

## 📦 Adding or Editing Products

All products are in `data/products.py`. Add a new product like this:

```python
{
    "id": "hoodie-pullover",
    "category": "zipper",
    "name": "Pullover Hoodie",
    "description": "Warm and comfortable pullover hoodie for winter.",
    "price": 799,
    "badge": "New",
    "badge_color": "#2da44e",
    "image": "/assets/hoodie.png",     # or None for placeholder
    "whatsapp_msg": "Hi, I want to buy Pullover Hoodie (₹799). Please share details.",
},
```

Then add the category to `CATEGORIES` if it's a new type:
```python
{"key": "hoodie", "label": "Hoodies"},
```

---

## 🗂️ How Orders Are Stored

Every customization order submitted via the `/customize` page is saved to `data/records/orders.json`:

```json
{
    "product": "Sports Jersey",
    "color": "Grey",
    "quantity": "10",
    "print_type": "Sublimation",
    "name": "John",
    "phone": "9876543210",
    "email": "john@example.com",
    "city": "Thane",
    "timestamp": "2026-04-07 04:02:41"
}
```

Design files uploaded are saved to the `uploads/` folder.

---

## 🔗 Key Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage |
| `/products` | Full product catalog |
| `/customize` | 5-step order customizer |
| `/gallery` | Photo gallery |
| `/about` | About the brand |
| `/contact` | Contact + store map |
| `/api/customize` | POST — save order |
| `/api/contact` | POST — save contact message |
| `/api/newsletter` | POST — save email signup |
| `/api/review` | POST — save customer review |
| `/api/buy/<id>` | GET — redirect to WhatsApp |
| `/api/products` | GET — return products as JSON |

---

## 🚀 Future Improvements

- [ ] Admin dashboard to view and manage orders
- [ ] Email notifications on new order submission (Flask-Mail)
- [ ] Payment gateway integration (Razorpay / UPI)
- [ ] User login for order tracking
- [ ] Move data storage from JSON files to SQLite or MySQL
- [ ] WhatsApp Business API integration for automated replies
- [ ] Google Maps Reviews API for live review pull

## 👨‍💻 Author
Mansi Jadhav
GitHub: (https://github.com/mansijadhav-16)
