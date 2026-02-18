from django import forms
from .models import *

class ProductForm(forms.ModelForm):
    class Meta:
        model = Product
        fields = '__all__'
        labels = {
            'product_id': 'Product ID',
            'name': 'Name',
            'sku': 'SKU',
            'Price': 'Price',
            'quantity': 'Quantity',
            'supplier': 'Supplier',
        }
        widgets = {
            'product_id': forms.NumberInput(attrs={'placeholder':'1', 'class':'fom-control'}),
            'name': forms.TextInput(attrs={'placeholder':'SHOES', 'class':'fom-control'}),
            'sku': forms.TextInput(attrs={'placeholder':'S1235', 'class':'fom-control'}),
            'price': forms.NumberInput(attrs={'placeholder':'19.95', 'class':'fom-control'}),
            'quantity': forms.NumberInput(attrs={'placeholder':'10', 'class':'fom-control'}),
            'supplier': forms.TextInput(attrs={'placeholder':'AREMS', 'class':'fom-control'}),
        }
