// بيانات الموديلات الافتراضية
const storeData = {
    "بدلات": [
        { name: "بدلة كلاسيك ذهبي", price: "15 ريال", img: "images/p1.webp" },
        { name: "بدلة المايسترو برو", price: "18 ريال", img: "images/p2.webp" }
    ],
    "فالينات": [
        { name: "فالينة تدريب ملكي", price: "7 ريال", img: "images/p4.webp" },
        { name: "فالينة بوليستر ممتاز", price: "8 ريال", img: "images/p5.webp" }
    ],
    "بنطلونات": [
        { name: "بنطلون رياضي ضيق", price: "10 ريال", img: "images/p3.webp" }
    ],
    "شورتات": [
        { name: "شورت تدريب صيفي", price: "5 ريال", img: "images/p6.webp" }
    ],
    "جاكيتات": [
        { name: "جاكيت رياضي شتوي", price: "20 ريال", img: "images/p7.webp" }
    ]
};

// وظيفة التنقل بين الشاشات
function toggleView(screenId) {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    document.querySelectorAll('section').forEach(s => s.classList.remove('active-screen'));
    
    const target = document.getElementById(screenId + '-screen');
    target.classList.remove('hidden');
    target.classList.add('active-screen');
    window.scrollTo(0,0);
}

// وظيفة تحميل المنتجات حسب القسم
function loadCategory(catName) {
    const list = document.getElementById('products-list');
    document.getElementById('cat-display-name').innerText = "تفصيل " + catName;
    list.innerHTML = ""; // مسح القائمة الحالية

    const items = storeData[catName] || [];
    
    items.forEach(item => {
        list.innerHTML += `
            <div class="product-item">
                <div class="product-img"><img src="${item.img}" style="width:100%"></div>
                <div class="product-info">
                    <h3>${item.name}</h3>
                    <p style="color:var(--gold)">${item.price}</p>
                    <a href="https://wa.me/968XXXXXXXX?text=السلام عليكم، أرغب في طلب تفصيل: ${item.name}" class="btn-order" target="_blank">
                        <i class="fab fa-whatsapp"></i> اطلب الآن
                    </a>
                </div>
            </div>
        `;
    });

    toggleView('shop');
}