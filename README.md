# 🍰 Sweet Cravings Bakery

### Every Bite Tells a Story

A modern and interactive bakery website developed using Python and Django. Sweet Cravings Bakery provides customers with an engaging experience to explore bakery products, discover flavours, customize cakes and interact with an online shopping interface.

## 🌸 Project Overview

Sweet Cravings Bakery is a single-page website designed with an elegant bakery theme, smooth scrolling navigation, interactive product previews and a responsive layout.

## ✨ Features

- Modern and attractive homepage
- Single-page smooth scrolling navigation
- Bakery product categories
- Interactive product quick-view pop-ups
- Interactive flavour experience
- Build Your Cake section
- Shopping cart interface
- Customer reviews section
- Contact section
- Django Admin product management
- Responsive website design

## 🛠️ Technologies Used

- Python
- Django
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Font Awesome
- SQLite
- Git and GitHub

## 📂 Project Structure

```text
SweetCravingsBakery/
│
├── config/
├── core/
│   ├── migrations/
│   ├── management/
│   ├── static/
│   │   ├── css/
│   │   └── js/
│   ├── templates/
│   │   └── core/
│   ├── admin.py
│   ├── models.py
│   ├── urls.py
│   └── views.py
│
├── manage.py
├── requirements.txt
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/hingemrunal10/sweet-cravings-bakery.git
```

### 2. Navigate to the Project

```bash
cd sweet-cravings-bakery
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate Virtual Environment

For Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure Environment Variables

Create a `.env` file in the project root:

```env
DJANGO_SECRET_KEY=your-own-secret-key
```

Use your own secret key. Never upload the actual `.env` file to GitHub.

### 7. Apply Database Migrations

```bash
python manage.py migrate
```

### 8. Create Admin Account

```bash
python manage.py createsuperuser
```

### 9. Run the Development Server

```bash
python manage.py runserver
```

Open your browser:

http://127.0.0.1:8000/

Admin panel:

http://127.0.0.1:8000/admin/

## 📸 Screenshots

Screenshots of the website will be added here.

- Homepage
- Flavour Experience
- Our Menu
- Product Quick View
- Build Your Cake
- Shopping Cart

## 🚀 Future Enhancements

- Online payment gateway integration
- Customer registration and login
- Order tracking system
- Email notifications
- Advanced product search and filtering
- Production deployment

## 🎯 Project Objective

The objective of this project is to demonstrate practical knowledge of full-stack web development, Django application development, frontend technologies, database management and interactive user interface design.

## 👩‍💻 Developer

**Mrunal Hinge**

B.Sc. Information Technology  
Full-Stack Web Development

**Mrunal Web Studio**

GitHub: https://github.com/hingemrunal10

Project Repository: https://github.com/hingemrunal10/sweet-cravings-bakery

---

⭐ Thank you for visiting Sweet Cravings Bakery!

**Every Bite Tells a Story.**