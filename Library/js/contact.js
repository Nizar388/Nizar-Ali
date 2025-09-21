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
            <div class="toast-body">${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto"></button>
        </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// =========================
// التحقق من الفورم
// =========================
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // منع إرسال النموذج بشكل افتراضي

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        // التحقق من الحقول
        if (name === "" || email === "" || message === "") {
            showToast("⚠️ الرجاء ملء جميع الحقول", "danger");
            return;
        }

        // التحقق من البريد الإلكتروني بصيغة صحيحة
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
            showToast("❌ البريد الإلكتروني غير صالح", "danger");
            return;
        }

        // نجاح
        showToast("✅ تم إرسال رسالتك بنجاح، شكرًا لتواصلك!", "success");

        // تفريغ الحقول بعد الإرسال
        form.reset();
    });
});
