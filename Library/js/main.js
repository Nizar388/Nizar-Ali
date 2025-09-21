// =========================
// Toast Notification (إشعار)
// =========================
function showToast(message, type = "success") {
    // إنشاء العنصر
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
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// =========================
// Modal (تفاصيل الكتاب)
// =========================
function showBookDetails(title, description, image) {
    // لو فيه مودال قديم نحذفه
    let oldModal = document.getElementById("bookModal");
    if (oldModal) oldModal.remove();

    // إنشاء مودال جديد
    let modalHTML = `
    <div class="modal fade" id="bookModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">${title}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <img src="${image}" class="img-fluid mb-3 rounded" alt="${title}">
            <p>${description}</p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
          </div>
        </div>
      </div>
    </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);

    // عرض المودال
    let modal = new bootstrap.Modal(document.getElementById("bookModal"));
    modal.show();
}

// =========================
// ربط الأزرار بالوظائف
// =========================
document.addEventListener("DOMContentLoaded", () => {
    // كل أزرار "عرض التفاصيل"
    document.querySelectorAll(".btn-primary").forEach((btn, index) => {
        btn.addEventListener("click", () => {
            let card = btn.closest(".card");
            let title = card.querySelector(".card-title").innerText;
            let description = card.querySelector(".card-text").innerText;
            let image = card.querySelector("img").src;

            // إظهار مودال
            showBookDetails(title, description, image);

            // إظهار إشعار
            showToast(`تم فتح تفاصيل: ${title}`, "info");
        });
    });
});
