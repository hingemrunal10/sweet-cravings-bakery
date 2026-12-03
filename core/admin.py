
from django.contrib import admin
from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "is_active")
    list_filter = ("is_active",)
    search_fields = ("name", "description")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "category",
        "product_type",
        "price",
        "is_available",
        "is_featured",
    )

    list_filter = (
        "category",
        "product_type",
        "is_available",
        "is_featured",
    )

    search_fields = ("name", "description")
    prepopulated_fields = {"slug": ("name",)}

    list_editable = ("price", "is_available", "is_featured")
