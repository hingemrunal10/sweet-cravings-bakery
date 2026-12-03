from django.shortcuts import render, redirect
from .models import Category, Product


# Online product images from Unsplash.
# Each product has its own image URL.
PRODUCT_IMAGES = {
    # CAKES
    "Chocolate Truffle Cake":
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "Red Velvet Cake":
        "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=900&q=85",
    "Strawberry Delight Cake":
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85",
    "Black Forest Cake":
        "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=900&q=85",
    "Pineapple Cake":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHRcvMlst4u3UU57zrUg2ZVO9Vf_tPf_q-3h1tybAJTS27rPtifo0y0CIW&s=10",
    "Butterscotch Cake":
        "https://beyondfrosting.com/wp-content/uploads/2019/12/Salted-Caramel-Butterscotch-Cake-7352.jpg",

    # COOKIES
    "Choco Chip Cookies":
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85",
    "Double Chocolate Cookies":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_JSpIKUysdOzABaYxmtfxmYq0VUA6dAzvcs5ZYbUFGQ&s=10",
    "Butter Cookies":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-UU9EDM2xyajL85e46UH_GM9iNR3G-V4Bx0LbJVLuYtbyUABqc4xW7IHN&s=10",
    "Oatmeal Cookies":
        "https://sallysbakingaddiction.com/wp-content/uploads/2017/05/oatmeal-chocolate-chip-cookies.jpg",
    "Almond Cookies":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5tTUYOXyY8sKBAaDFbS4eCtj3akjhbVKIlK79diYUX1a-sqTcsc95Kmqg&s=10",

    # CUPCAKES
    "Chocolate Cupcake":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS47pdCgQSEAADJGURrsVEjkhYWHpQB_dQ8jl4JpabaPi14CvZBsSvb6Ug&s=10",
    "Vanilla Cupcake":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYQJAaL7FUr38ZfSgx8ZGMbztr5YC3EHuBLVLsJ28d7ZfWw4EyGeToSSM&s=10",
    "Strawberry Cupcake":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjg9n2pkyHcPKRH2sSvwD7QFX2spqK-2qebypm6K7sZoamfY4SgQKMKGA&s=10",
    "Red Velvet Cupcake":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX8hz6qMsfdc-RxeHo4sjVdTyy64v9MfYWR3vvHOuIBQ&s=10",
    "Oreo Cupcake":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxiWdcD4Rpss6PAXQ9IyB7DfRmuraNdLN-0pRYj97Hcvo_Us3fDBM0Q6s&s=10",

    # OTHER BAKERY ITEMS
    "Chocolate Brownie":
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    "Classic Garlic Bread":
        "https://www.indianveggiedelight.com/wp-content/uploads/2017/03/dominos_stuffed_garlic_bread_final.jpg",
    "Cheese Garlic Toast":
        "https://hips.hearstapps.com/hmg-prod/images/delish-081821-cheesy-garlicbread-03-jg-1632166353.jpg?crop=0.668xw:1.00xh;0.138xw,0&resize=640:*",

    # PASTRIES
    "Chocolate Pastry":
        "https://cdn.uengage.io/uploads/28289/image-FUBM98-1750138592.jpg",
    "Black Forest Pastry":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvZPswDaZ4iDScuGRPiBA67Mq2Rt1rqOHG2jlZywwPcQ&s=10",
    "Pineapple Pastry":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRilVLNVgcteh90aeHYArw9uc3yWplN_OqJkis10B4vfME48OuaBQUkqpM&s=10",
    "Red Velvet Pastry":
        "https://cdn.uengage.io/uploads/28289/image-A34PCN-1750405924.jpg",
    "Butterscotch Pastry":
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv1vxutGMnX9v1iIBtqYkgur14AP3Yg3ZWGGSn25G1hA&s=10",
    "Cinnamon Roll":    
        "https://easyweeknightrecipes.com/wp-content/uploads/2022/06/Cinnamon-Rolls31791.jpg",
}


DEFAULT_IMAGES = {
    "CAKE": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "COOKIE": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85",
    "CUPCAKE": "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85",
    "PASTRY": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "OTHER": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
}


def assign_demo_images(product_list):
    """
    Assign online images to products.
    Images uploaded through Django Admin take priority.
    """
    for product in product_list:
        product.demo_image = PRODUCT_IMAGES.get(
            product.name,
            DEFAULT_IMAGES.get(
                product.product_type,
                DEFAULT_IMAGES["CAKE"]
            )
        )


def home(request):
    categories = Category.objects.filter(
        is_active=True
    ).order_by("name")

    products = list(
        Product.objects.filter(
            is_available=True
        ).select_related("category").order_by(
            "-is_featured",
            "-created_at"
        )
    )

    experience_products = [
        product for product in products
        if product.product_type in ["CAKE", "PASTRY"]
    ][:8]

    assign_demo_images(products)
    assign_demo_images(experience_products)

    context = {
        "categories": categories,
        "products": products,
        "experience_products": experience_products,
    }

    return render(request, "core/home.html", context)


def menu(request):
    return redirect("/#collection")


def product_detail(request, slug):
    return redirect("/#collection")
