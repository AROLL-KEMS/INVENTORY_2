const modalOverlay = document.getElementById('modalOverlay');

    window.onload = function() {
        loadProducts();
    };

    // Modal Control Logic (Replaces Bootstrap's JS)
    function openModal() {
        document.getElementById('productForm').reset();
        document.getElementById('hidden_id').value = '';
        document.getElementById('modalTitle').innerText = "Add Product";
        modalOverlay.style.display = 'flex';
    }

    function closeModal() {
        modalOverlay.style.display = 'none';
    }

    // Close modal if user clicks outside the content box
    window.onclick = function(event) {
        if (event.target == modalOverlay) closeModal();
    }

    function loadProducts() {
        fetch('/api/products/')
        .then(res => res.json())
        .then(data => {
            let rows = '';
            data.forEach(p => {
                rows += `<tr>
                    <td>${p.sku}</td>
                    <td>${p.name}</td>
                    <td>$${parseFloat(p.price).toFixed(2)}</td>
                    <td>${p.quantity}</td>
                    <td>
                        <button class="btn btn-warning" style="padding: 4px 8px; font-size: 12px;" onclick="editProduct(${p.product_id})">Edit</button>
                        <button class="btn btn-danger" style="padding: 4px 8px; font-size: 12px;" onclick="deleteProduct(${p.product_id})">Delete</button>
                    </td>
                </tr>`;
            });
            document.getElementById('productTable').innerHTML = rows;
        })
        .catch(err => console.error("Could not load products. Check API."));
    }

    document.getElementById('productForm').onsubmit = function(e) {
        e.preventDefault();
        const id = document.getElementById('hidden_id').value;
        const data = {
            name: document.getElementById('id_name').value,
            sku: document.getElementById('id_sku').value,
            price: document.getElementById('id_price').value,
            quantity: document.getElementById('id_quantity').value,
            supplier: document.getElementById('id_supplier').value,
        };

        let url = id ? `/api/products/update/${id}/` : '/api/products/create/';
        
        fetch(url, {
            method: 'POST',
            headers: { 
                'X-CSRFToken': '{{ csrf_token }}', 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(data)
        }).then(() => {
            closeModal();
            loadProducts();
        });
    };

    function editProduct(id) {
        fetch(`/api/products/detail/${id}/`)
        .then(res => res.json())
        .then(p => {
            document.getElementById('hidden_id').value = p.product_id;
            document.getElementById('id_name').value = p.name;
            document.getElementById('id_sku').value = p.sku;
            document.getElementById('id_price').value = p.price;
            document.getElementById('id_quantity').value = p.quantity;
            document.getElementById('id_supplier').value = p.supplier;
            document.getElementById('modalTitle').innerText = "Edit Product";
            modalOverlay.style.display = 'flex';
        });
    }

    function deleteProduct(id) {
        if(confirm("Are you sure?")) {
            fetch(`/api/products/delete/${id}/`, {
                method: 'POST',
                headers: { 'X-CSRFToken': '{{ csrf_token }}' }
            }).then(() => loadProducts());
        }
    }