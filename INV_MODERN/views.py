from django.shortcuts import render, get_object_or_404
from django.http import JsonResponse
from .models import Product
import json

# Render the main page
def inventory_page(request):
    return render(request, 'invapp/inventory.html')

# API: List all products
def api_product_list(request):
    products = list(Product.objects.values())
    return JsonResponse(products, safe=False)

# API: Get single product
def api_product_detail(request, product_id):
    product = get_object_or_404(Product, product_id=product_id)
    return JsonResponse({
        'product_id': product.product_id,
        'name': product.name,
        'sku': product.sku,
        'price': product.price,
        'quantity': product.quantity,
        'supplier': product.supplier,
    })

# API: Create product
def api_product_create(request):
    if request.method == "POST":
        data = json.loads(request.body)
        product = Product.objects.create(**data)
        return JsonResponse({'status': 'success'})

# API: Update product
def api_product_update(request, product_id):
    if request.method == "POST":
        data = json.loads(request.body)
        Product.objects.filter(product_id=product_id).update(**data)
        return JsonResponse({'status': 'success'})

# API: Delete product
def api_product_delete(request, product_id):
    if request.method == "POST":
        product = get_object_or_404(Product, product_id=product_id)
        product.delete()
        return JsonResponse({'status': 'success'})