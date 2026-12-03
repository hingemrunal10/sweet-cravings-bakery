
from django.core.management.base import BaseCommand
from core.models import Category, Product


class Command(BaseCommand):
    help = "Add sample products to the Sweet Cravings Bakery menu"

    def handle(self, *args, **options):

        menu = {
            "Cakes": {
                "type": "CAKE",
                "products": [
                    ("Chocolate Truffle Cake", "Rich chocolate cake layered with smooth chocolate ganache.", "650.00"),
                    ("Red Velvet Cake", "Soft red velvet sponge with creamy frosting.", "750.00"),
                    ("Strawberry Delight Cake", "Fresh strawberry flavour with soft cream layers.", "700.00"),
                    ("Black Forest Cake", "Chocolate sponge with cream and cherry filling.", "680.00"),
                    ("Pineapple Cake", "Classic pineapple cake with whipped cream.", "600.00"),
                    ("Butterscotch Cake", "Delicious butterscotch cake with crunchy praline.", "650.00"),
                ],
            },
            "Cookies": {
                "type": "COOKIE",
                "products": [
                    ("Choco Chip Cookies", "Crunchy cookies loaded with chocolate chips. Pack of 6.", "120.00"),
                    ("Double Chocolate Cookies", "Chocolate cookies with rich chocolate chunks. Pack of 6.", "150.00"),
                    ("Butter Cookies", "Classic buttery and crispy cookies. Pack of 6.", "100.00"),
                    ("Oatmeal Cookies", "Golden baked cookies with oats. Pack of 6.", "130.00"),
                    ("Almond Cookies", "Crispy cookies with a delicious almond flavour. Pack of 6.", "140.00"),
                ],
            },
            "Cupcakes": {
                "type": "CUPCAKE",
                "products": [
                    ("Chocolate Cupcake", "Soft chocolate cupcake topped with chocolate frosting.", "90.00"),
                    ("Vanilla Cupcake", "Classic vanilla cupcake with creamy topping.", "80.00"),
                    ("Strawberry Cupcake", "Strawberry flavoured cupcake with pink frosting.", "100.00"),
                    ("Red Velvet Cupcake", "Red velvet cupcake with cream cheese frosting.", "110.00"),
                    ("Oreo Cupcake", "Chocolate cupcake topped with Oreo-style cream.", "110.00"),
                ],
            },
            "Other Bakery Items": {
                "type": "OTHER",
                "products": [
                    ("Chocolate Brownie", "Fudgy chocolate brownie with a rich centre.", "100.00"),
                    ("Classic Garlic Bread", "Freshly baked bread with garlic and herbs.", "120.00"),
                    ("Cheese Garlic Toast", "Toasted bread topped with cheese and garlic.", "130.00"),
                    ("Cinnamon Roll", "Soft roll with cinnamon filling and sweet glaze.", "110.00"),
                ],
            },
            "Pastries": {
                "type": "PASTRY",
                "products": [
                    ("Chocolate Pastry", "Soft chocolate sponge with rich chocolate cream.", "110.00"),
                    ("Black Forest Pastry", "Chocolate pastry with cream and cherry topping.", "120.00"),
                    ("Pineapple Pastry", "Light sponge pastry with pineapple cream.", "100.00"),
                    ("Red Velvet Pastry", "Red velvet sponge with smooth cream frosting.", "120.00"),
                    ("Butterscotch Pastry", "Butterscotch cream pastry with crunchy praline.", "110.00"),
                ],
            },
        }

        created_count = 0
        existing_count = 0

        for category_name, category_data in menu.items():

            category, _ = Category.objects.get_or_create(
                name=category_name,
                defaults={
                    "description": f"Explore our delicious {category_name.lower()}."
                },
            )

            if not category.is_active:
                category.is_active = True
                category.save()

            for name, description, price in category_data["products"]:

                product, created = Product.objects.get_or_create(
                    name=name,
                    category=category,
                    defaults={
                        "product_type": category_data["type"],
                        "description": description,
                        "price": price,
                        "is_available": True,
                        "is_featured": False,
                    },
                )

                if created:
                    created_count += 1
                    self.stdout.write(self.style.SUCCESS(
                        f"Added: {name}"
                    ))
                else:
                    existing_count += 1
                    self.stdout.write(
                        f"Already exists: {name} (not changed)"
                    )

        self.stdout.write("")
        self.stdout.write(self.style.SUCCESS(
            f"Menu setup complete! Added: {created_count}, Already present: {existing_count}"
        ))