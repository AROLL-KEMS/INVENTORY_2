from django.urls import path
from . import views

urlpatterns = [
    path('', views.inventory_page, name='home'),
    path('api/products/', views.api_product_list),
    path('api/products/detail/<int:product_id>/', views.api_product_detail),
    path('api/products/create/', views.api_product_create),
    path('api/products/update/<int:product_id>/', views.api_product_update),
    path('api/products/delete/<int:product_id>/', views.api_product_delete),
]
