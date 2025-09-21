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
// التحقق من إنشاء الحساب
// =========================
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signupForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();
        let confirmPassword = document.getElementById("confirmPassword").value.trim();

        // التحقق من الحقول
        if (name === "" || email === "" || password === "" || confirmPassword === "") {
            showToast("⚠️ الرجاء ملء جميع الحقول", "danger");
            return;
        }

        // التحقق من البريد الإلكتروني
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
            showToast("❌ البريد الإلكتروني غير صالح", "danger");
            return;
        }

        // التحقق من تطابق كلمة المرور
        if (password !== confirmPassword) {
            showToast("❌ كلمة المرور غير متطابقة", "danger");
            return;
        }

        // حفظ بيانات المستخدم في localStorage
        let user = { name, email, password };
        localStorage.setItem("user", JSON.stringify(user));

        showToast("✅ تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن", "success");

        // إعادة تعيين الفورم
        form.reset();
    });
});
