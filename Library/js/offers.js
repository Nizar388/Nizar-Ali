// =========================
// Toast Notification (إشعار)
// =========================
function showToast(message, type = "success") {
    let toast = document.createElement("div");
    toast.className = `toast align-items-center text-bg-${type} border-0 show`;
    toast.setAttribute("role", "alert");
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.zIndex = "9999";
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    document.body.appendChild(toast);

    // يختفي بعد 3 ثواني
    setTimeout(() => toast.remove(), 3000);
}

// =========================
// ربط الأزرار بالوظائف
// =========================
document.addEventListener("DOMContentLoaded", () => {
    // كل الأزرار اللي عندها class="add-offer"
    document.querySelectorAll(".add-offer").forEach((btn) => {
        btn.addEventListener("click", () => {
            let row = btn.closest("tr"); // الصف الخاص بالكتاب
            let bookName = row.querySelector("td:nth-child(2)").innerText;

            // إظهار إشعار
            showToast(`📚 تمت إضافة "${bookName}" إلى السلة`, "info");
        });
    });
});

let cart = JSON.parse(localStorage.getItem("miniCart")) || [];

// تحديث السلة
function updateCart() {
    let cartCount = document.getElementById("cart-count");
    let cartList = document.getElementById("cart-list");

    cartCount.textContent = cart.length;
    cartList.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        cartList.appendChild(li);
    });

    localStorage.setItem("miniCart", JSON.stringify(cart));
}

// إضافة للسلة مع حركة
function addToCart(bookName, btn) {
    cart.push(bookName);
    updateCart();

    // حركة انتقال للكتاب
    let img = btn.closest("tr").querySelector("img");
    let clone = img.cloneNode();
    clone.style.position = "absolute";
    clone.style.width = "60px";
    clone.style.transition = "all 1s ease";
    let rect = img.getBoundingClientRect();
    clone.style.top = rect.top + "px";
    clone.style.left = rect.left + "px";
    document.body.appendChild(clone);

    let cartBtn = document.getElementById("cart-btn").getBoundingClientRect();
    setTimeout(() => {
        clone.style.top = cartBtn.top + "px";
        clone.style.left = cartBtn.left + "px";
        clone.style.opacity = "0";
    }, 100);

    setTimeout(() => clone.remove(), 1000);
}

// عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
    updateCart();

    // زر إظهار / إخفاء القائمة
    document.getElementById("cart-btn").addEventListener("click", () => {
        document.getElementById("cart-dropdown").classList.toggle("show");
    });

    // زر إفراغ السلة
    document.getElementById("clear-cart").addEventListener("click", () => {
        cart = [];
        updateCart();
    });

    // ربط الأزرار
    document.querySelectorAll(".add-offer").forEach((btn) => {
        btn.addEventListener("click", () => {
            let row = btn.closest("tr");
            let bookName = row.querySelector("td:nth-child(2)").innerText;
            addToCart(bookName, btn);
        });
    });
});
