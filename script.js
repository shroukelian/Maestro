// --- إدارة المتجر ---
const inventory = {
    "بدلات": [
        { name: "بدلة كلاسيك ذهبي", price: 15, img: "images/p1.webp" },
        { name: "بدلة المايسترو برو", price: 18, img: "images/p2.webp" }
    ],
    "بنطلونات": [
        { name: "بنطلون رياضي ضيق", price: 10, img: "images/p3.webp" }
    ],
    "فالينات": [
        { name: "فالينة تدريب ملكي", price: 7, img: "images/p4.webp" },
        { name: "فالينة المايسترو الأصلية", price: 8, img: "images/p5.webp" }
    ],
    "شورتات": [
        { name: "شورت صيفي مريح", price: 5, img: "images/p6.webp" }
    ],
    "جاكيتات": [
        { name: "جاكيت المايسترو الشتوي", price: 20, img: "images/p7.webp" }
    ]
};

const validCoupons = { "MYSTRO10": 2 };
let currentOrder = { name: "", basePrice: 0, finalPrice: 0 };

function renderCategories() {
    const container = document.getElementById('categories-render');
    container.innerHTML = "";
    Object.keys(inventory).forEach((cat, index) => {
        const iconColor = index % 2 === 0 ? "blue" : "green";
        const icons = { "بدلات": "fa-tshirt", "بنطلونات": "fa-running", "فالينات": "fa-shirt", "شورتات": "fa-user-ninja", "جاكيتات": "fa-mitten" };
        container.innerHTML += `
            <div class="category-card" onclick="loadCategory('${cat}')">
                <div class="cat-icon ${iconColor}"><i class="fas ${icons[cat] || 'fa-cut'}"></i></div>
                <span>تفصيل ${cat}</span>
            </div>
        `;
    });
}

function toggleView(screenId) {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    document.getElementById(screenId + '-screen').classList.remove('hidden');
    document.getElementById(screenId + '-screen').classList.add('active-screen');
    if(screenId === 'categories') renderCategories();
    window.scrollTo(0,0);
}

function loadCategory(catName) {
    const list = document.getElementById('products-list');
    document.getElementById('cat-display-name').innerText = "تفصيل " + catName;
    list.innerHTML = "";
    const items = inventory[catName] || [];
    
    items.forEach(item => {
        list.innerHTML += `
            <div class="product-item">
                <div class="product-img"><img src="${item.img}" alt="${item.name}" onerror="this.src='https://placehold.co/400x500/111/D4AF37?text=No+Image'"></div>
                <div class="product-info">
                    <h3>${item.name}</h3>
                    <p style="color:var(--gold); font-weight:bold; font-size:1.2rem; margin-bottom:10px;">${item.price} ريال</p>
                    <button class="btn-order" onclick="openOrderModal('${item.name}', ${item.price})">
                        <i class="fas fa-magic"></i> اطلب تفصيل الآن
                    </button>
                </div>
            </div>
        `;
    });
    toggleView('shop');
}

function openOrderModal(name, price) {
    currentOrder.name = name;
    currentOrder.basePrice = price;
    document.getElementById('order-modal').classList.remove('hidden'); // إظهار المودال هنا فقط
    document.getElementById('modal-item-name').innerText = "طلب تفصيل: " + name;
    
    const d = new Date(); d.setDate(d.getDate() + 10);
    document.getElementById('delivery-date').innerText = d.toLocaleDateString('ar-OM');
    
    calculateFinalPrice();
}

function calculateFinalPrice() {
    const fabricExtra = parseFloat(document.getElementById('fabric-select').value);
    currentOrder.finalPrice = currentOrder.basePrice + fabricExtra;
    document.getElementById('total-price-display').innerText = currentOrder.finalPrice;
}

function applyCoupon() {
    const code = document.getElementById('coupon-input').value.toUpperCase();
    if (validCoupons[code]) {
        currentOrder.finalPrice -= validCoupons[code];
        document.getElementById('total-price-display').innerText = currentOrder.finalPrice;
        alert("تم تطبيق الخصم بنجاح!");
    } else {
        alert("كود الخصم غير صحيح أو منتهي");
    }
}

function sendOrderToWA() {
    const notes = document.getElementById('order-notes').value || "لا توجد ملاحظات";
    const fabric = document.getElementById('fabric-select').selectedOptions[0].text;
    const date = document.getElementById('delivery-date').innerText;
    
    const msg = `*طلب تفصيل جديد من متجر المايسترو*%0A---------------------------%0A*الموديل:* ${currentOrder.name}%0A*نوع القماش:* ${fabric}%0A*المقاسات والملاحظات:* ${notes}%0A*موعد الاستلام المتوقع:* ${date}%0A*السعر النهائي:* ${currentOrder.finalPrice} ريال%0A---------------------------%0A_يرجى إرسال صورة الموديل إذا قمت بإرفاقها في الموقع_`;
    
    window.open(`https://wa.me/96892111393?text=${msg}`, '_blank');
}

function closeModal() { document.getElementById('order-modal').classList.add('hidden'); }