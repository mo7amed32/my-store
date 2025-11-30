// 1. قاعدة بيانات المنتجات
const products = [
    // شاشات
    { id: 1, name: "Samsung Smart TV 55 inch 4K", price: 18500, category: "Screens", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=60" },
    { id: 2, name: "LG Smart TV 43 inch", price: 12000, category: "Screens", image: "https://images.unsplash.com/photo-1593784697517-59530cdb8b60?auto=format&fit=crop&w=500&q=60" },
    { id: 3, name: "Sony Android TV 65 inch", price: 25000, category: "Screens", image: "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?auto=format&fit=crop&w=500&q=60" },
    { id: 4, name: "Tornado 32 inch HD", price: 6500, category: "Screens", image: "https://images.unsplash.com/photo-1552975084-6e027cd345c2?auto=format&fit=crop&w=500&q=60" },

    // لابتوبات
    { id: 5, name: "Dell G15 Gaming Laptop", price: 35000, category: "Laptops", image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=500&q=60" },
    { id: 6, name: "MacBook Air M1", price: 42000, category: "Laptops", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&w=500&q=60" },
    { id: 7, name: "HP Pavilion 15", price: 28000, category: "Laptops", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=60" },
    { id: 8, name: "Lenovo IdeaPad 3", price: 15500, category: "Laptops", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=500&q=60" },

    // موبايلات
    { id: 9, name: "iPhone 14 Pro Max", price: 55000, category: "Mobiles", image: "https://images.unsplash.com/photo-1678685888166-024821815db6?auto=format&fit=crop&w=500&q=60" },
    { id: 10, name: "Samsung S23 Ultra", price: 48000, category: "Mobiles", image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=500&q=60" },
    { id: 11, name: "Xiaomi Redmi Note 12", price: 9500, category: "Mobiles", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff23?auto=format&fit=crop&w=500&q=60" },
    { id: 12, name: "Realme C55", price: 7800, category: "Mobiles", image: "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&w=500&q=60" },

    // إلكترونيات متنوعة
    { id: 13, name: "PlayStation 5 Console", price: 32000, category: "Gaming", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=500&q=60" },
    { id: 14, name: "Apple AirPods Pro", price: 9000, category: "Audio", image: "https://images.unsplash.com/photo-1603351154351-5cf99bc32f2d?auto=format&fit=crop&w=500&q=60" },
    { id: 15, name: "JBL Bluetooth Speaker", price: 3200, category: "Audio", image: "https://images.unsplash.com/photo-1543512214-318c77a799bf?auto=format&fit=crop&w=500&q=60" },
    { id: 16, name: "Mechanical Keyboard RGB", price: 1500, category: "Accessories", image: "https://images.unsplash.com/photo-1587829741301-dc798b91a603?auto=format&fit=crop&w=500&q=60" },
    { id: 17, name: "Logitech Gaming Mouse", price: 900, category: "Accessories", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=60" },
    { id: 18, name: "WiFi Router TP-Link", price: 1100, category: "Networking", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=60" },
    { id: 19, name: "External Hard Drive 1TB", price: 2800, category: "Storage", image: "https://images.unsplash.com/photo-1531492391218-35688536109d?auto=format&fit=crop&w=500&q=60" },
    { id: 20, name: "Receiver Astra HD", price: 450, category: "Receivers", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=60" }
];

// 2. دالة عرض المنتجات
function renderProducts() {
    const container = document.getElementById('products-container');
    if (!container) {
        console.error("خطأ: لم يتم العثور على المكان المخصص للمنتجات في HTML");
        return;
    }

    container.innerHTML = '';
    products.forEach(product => {
        container.innerHTML += `
            <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div class="card h-100 shadow-sm border-0">
                    <div class="position-relative">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
                        <span class="badge bg-primary position-absolute top-0 end-0 m-2">${product.category}</span>
                    </div>
                    <div class="card-body text-center d-flex flex-column">
                        <h6 class="card-title fw-bold mb-2">${product.name}</h6>
                        <p class="card-text text-primary fw-bold fs-5 mb-3">${product.price.toLocaleString()} EGP</p>
                        <button onclick="addToCart(${product.id})" class="btn btn-outline-primary w-100 mt-auto fw-bold">
                            <i class="fa-solid fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// 3. إضافة للسلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert("✅ Added: " + product.name);
}

// 4. عرض السلة
function renderCart() {
    const cartTable = document.getElementById('cart-items');
    const totalPriceEl = document.getElementById('total-price');
    if (!cartTable) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartTable.innerHTML = '';
    let total = 0;

    if(cart.length === 0) {
        cartTable.innerHTML = <tr><td colspan="4" class="text-muted py-3">Cart is empty!</td></tr>;
    }

    cart.forEach((item, index) => {
        total += item.price;
        cartTable.innerHTML += `
            <tr>
                <td><img src="${item.image}" width="50" class="rounded"></td>
                <td class="fw-bold">${item.name}</td>
                <td>${item.price.toLocaleString()}</td>
                <td><button onclick="removeFromCart(${index})" class="btn btn-danger btn-sm"><i class="fa-solid fa-trash"></i></button></td>
            </tr>
        `;
    });

    if (totalPriceEl) totalPriceEl.innerText = total.toLocaleString();
}

// 5. حذف من السلة
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// تشغيل الكود
renderProducts();
renderCart();