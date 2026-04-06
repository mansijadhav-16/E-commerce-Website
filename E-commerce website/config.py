"""
Configuration File for Printora Backend
All settings, credentials, and constant variables should be stored here.
"""

class Config:
    # ── Server Configuration ──
    HOST = "0.0.0.0"
    PORT = 5000
    DEBUG = True

    # ── Business Details ──
    BUSINESS_NAME = "Printora"
    PHONE_NUMBER = "Your Phone Number"
    WHATSAPP_NUMBER = "Your WhatsApp Number"  # Format needed for API links without spaces/plus
    EMAIL_ADDRESS = "Your Email Address" #Your email address
    ADDRESS = "Your Address"
    
    # ── Social Media Links ──
    INSTAGRAM_URL = "https://instagram.com/printora"
    FACEBOOK_URL = "https://facebook.com/printora"
    TWITTER_URL = "https://twitter.com/printora"
    YOUTUBE_URL = "https://youtube.com/printora"
    
    # ── Map & Location ──
    MAPS_URL = "Your map url"
    MAPS_EMBED_URL = "Your map embed url"

    # ── External APIs (Optional for Future) ──
    # DB_URI = "sqlite:///printora.db"
    # SMTP_SERVER = "smtp.gmail.com"
    # SMTP_PORT = 587
    # SMTP_USER = "your-email@gmail.com"
    # SMTP_PASS = "your-app-password"

    # ── App Configuration & Upload Guidelines ──
    SECRET_KEY = "printora_super_secret_key"  # Used for session security
    UPLOAD_FOLDER = "uploads"
    RECORDS_FOLDER = "data/records"
    MAX_CONTENT_LENGTH = 20 * 1024 * 1024  # Enforce 20 MB max-limit for design file uploads

    # ── SEO & Pages Information for Dynamic Rendering ──
    PAGES_INFO = {
        "home": {
            "title": f"Custom T-Shirt & Jersey Printing — Thane | {BUSINESS_NAME}",
            "description": f"{BUSINESS_NAME} — Premium custom T-shirt printing, jersey printing & sportswear manufacturing in Kalwa, Thane. Fast delivery, 5.0 Google rating."
        },
        "products": {
            "title": f"Our Products | {BUSINESS_NAME}",
            "description": f"Explore premium custom apparel, jerseys, and sportswear by {BUSINESS_NAME}. Manufactured in Thane with highest quality standards."
        },
        "gallery": {
            "title": f"Gallery | {BUSINESS_NAME}",
            "description": f"Explore the gallery of {BUSINESS_NAME}. View our high-quality custom printed t-shirts, sports jerseys, and behind-the-scenes action."
        },
        "about": {
            "title": f"About Us | {BUSINESS_NAME}",
            "description": f"Learn the story behind {BUSINESS_NAME} — Thane's premier custom sportswear printing studio. Crafting high-quality jerseys and T-shirts since 2015."
        },
        "customize": {
            "title": f"Customize Your Order | {BUSINESS_NAME}",
            "description": f"Design your own custom jersey, t-shirt or sportswear with {BUSINESS_NAME}. Choose product, color, quantity and upload your design."
        },
        "contact": {
            "title": f"Contact Us | {BUSINESS_NAME}",
            "description": f"Get in touch with {BUSINESS_NAME}. Premium custom sportswear printing in Thane. Contact us for bulk orders, custom jerseys, and personalized T-shirts."
        }
    }

