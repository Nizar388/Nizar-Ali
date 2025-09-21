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
// التحقق من تسجيل الدخول
// =========================
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();

        // التحقق من الحقول
        if (email === "" || password === "") {
            showToast("⚠️ الرجاء إدخال البريد وكلمة المرور", "danger");
            return;
        }

        // التحقق من صيغة البريد
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
            showToast("❌ البريد الإلكتروني غير صالح", "danger");
            return;``
        }

        // تحقق مبدئي (ممكن تستبدله بقاعدة بيانات لاحقًا)
        if (email === "test@gmail.com" && password === "123456") {
            showToast("✅ تم تسجيل الدخول بنجاح!", "success");
            form.reset();
        } else {
            showToast("❌ البريد أو كلمة المرور غير صحيحة", "danger");
        }
    });
});
