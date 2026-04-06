import os
import json
import shutil
from datetime import datetime
from flask import Flask, request, jsonify, render_template, redirect
from werkzeug.utils import secure_filename
from config import Config
from data.products import PRODUCTS, CATEGORIES

# Initialize Flask, using the current directory for templates and static files 
app = Flask(__name__, static_folder='.', static_url_path='', template_folder='.')
app.config.from_object(Config)

# Ensure data and upload directories exist
os.makedirs(app.config['RECORDS_FOLDER'], exist_ok=True)
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

@app.after_request
def add_header(r):
    r.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    r.headers["Pragma"] = "no-cache"
    r.headers["Expires"] = "0"
    return r




def save_record(filename, data):
    """Helper to save form submissions to a JSON file"""
    filepath = os.path.join(app.config['RECORDS_FOLDER'], filename)
    records = []
    if os.path.exists(filepath):
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                records = json.load(f)
        except Exception:
            pass
    records.append(data)
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(records, f, indent=4)

# Serve the main Homepage dynamically (injecting Config variables)
@app.route('/')
def home():
    return render_template('index.html', conf=app.config, page_info=app.config['PAGES_INFO']['home'])

# ── Clean URL Routes for all Pages ──

@app.route('/products')
def products_page():
    return render_template(
        'pages/products.html',
        conf=app.config,
        page_info=app.config['PAGES_INFO']['products'],
        products=PRODUCTS,
        categories=CATEGORIES
    )

@app.route('/customize')
def customize_page():
    return render_template('pages/customize.html', conf=app.config, page_info=app.config['PAGES_INFO']['customize'])

@app.route('/gallery')
def gallery_page():
    return render_template('pages/gallery.html', conf=app.config, page_info=app.config['PAGES_INFO']['gallery'])

@app.route('/about')
def about_page():
    return render_template('pages/about.html', conf=app.config, page_info=app.config['PAGES_INFO']['about'])

@app.route('/contact')
def contact_page():
    return render_template('pages/contact.html', conf=app.config, page_info=app.config['PAGES_INFO']['contact'])


# ── API: Form Submissions ──

@app.route('/api/customize', methods=['POST'])
def api_customize():
    data = request.form.to_dict()
    data['timestamp'] = str(datetime.now())
    
    # Save uploaded front design file if present
    file_front = request.files.get('design_front')
    if file_front and file_front.filename:
        filename = secure_filename(f"front_{int(datetime.now().timestamp())}_{file_front.filename}")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file_front.save(filepath)
        data['design_front_file'] = filepath

    # Save uploaded back design file if present
    file_back = request.files.get('design_back')
    if file_back and file_back.filename:
        filename = secure_filename(f"back_{int(datetime.now().timestamp())}_{file_back.filename}")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file_back.save(filepath)
        data['design_back_file'] = filepath
        
    save_record('orders.json', data)
    return jsonify({"success": True, "message": "Customization order saved successfully"})

@app.route('/api/review', methods=['POST'])
def api_review():
    data = request.form.to_dict()
    if not data:
        # Fallback to json if somehow sent as json
        data = request.get_json() or {}
    
    data['timestamp'] = str(datetime.now())
    
    # Save uploaded photo if present
    photo_file = request.files.get('photo')
    if photo_file and photo_file.filename:
        filename = secure_filename(f"review_{int(datetime.now().timestamp())}_{photo_file.filename}")
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        photo_file.save(filepath)
        data['photo_file'] = filepath
        
    save_record('reviews.json', data)
    return jsonify({"success": True, "message": "Review submitted successfully"})

@app.route('/api/newsletter', methods=['POST'])
def api_newsletter():
    data = request.get_json()
    if not data or not data.get('email'):
        return jsonify({"error": "Email is required"}), 400
    data['timestamp'] = str(datetime.now())
    save_record('newsletter.json', data)
    return jsonify({"success": True, "message": "Subscribed successfully"})

@app.route('/api/contact', methods=['POST'])
def api_contact():
    data = request.get_json()
    if data:
        data['timestamp'] = str(datetime.now())
        save_record('contacts.json', data)
    return jsonify({"success": True, "message": "Contact message saved"})


# ── API: Existing Endpoints ──

@app.route('/api/buy/<product_id>', methods=['GET'])
def buy_now(product_id):
    product = next((p for p in PRODUCTS if p['id'] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    wa_number = app.config['WHATSAPP_NUMBER']
    msg = product.get('whatsapp_msg', f"Hi, I want to buy {product['name']} (₹{product['price']}). Please share details.")
    import urllib.parse
    wa_url = f"https://wa.me/{wa_number}?text={urllib.parse.quote(msg)}"
    return redirect(wa_url)

@app.route('/api/products', methods=['GET'])
def api_products():
    cat = request.args.get('category', 'all')
    result = PRODUCTS if cat == 'all' else [p for p in PRODUCTS if p['category'] == cat]
    return jsonify(result)

if __name__ == '__main__':
    print(f"🚀 Starting {app.config['BUSINESS_NAME']} Python Backend...")
    print(f"🌍 Access the website at: http://127.0.0.1:{app.config['PORT']}")
    app.run(host=app.config['HOST'], port=app.config['PORT'], debug=app.config['DEBUG'])

