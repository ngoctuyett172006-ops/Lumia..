/**
 * Lumia – Trang Sức Cao Cấp
 * script.js — Tất cả các hành vi tương tác trên trang web
 */

"use strict";

/* ══════════════════════════════════════════
   0. DANH SÁCH SẢN PHẨM TOÀN CỤC (GLOBAL PRODUCTS DATA)
   ══════════════════════════════════════════ */
window.Lumia_PRODUCTS = [
  { id: 1,  name: "Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue",        cat: "nhan",       material: ["vang-18k","kim-cuong"], price: 24800000, oldPrice: 29500000, rating: 5, reviews: 128, image: "images/Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue.jpg", badge: "new",  desc: "Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue" },
  { id: 2,  name: "Lắc Tay Bạc Ý 925 Đính Đá Saphia Xanh Lấp Lánh",     cat: "vong",       material: ["vang-18k"],             price: 14200000, oldPrice: 16700000, rating: 5, reviews: 95,  image: "images/Lắc Tay Bạc Ý 925 Đính Đá Saphia Xanh Lấp Lánh.jpg", badge: "sale", desc: "Lắc Tay Bạc Ý 925 Đính Đá Saphia Xanh Lấp Lánh" },
  { id: 3,  name: "Vòng Cổ Vàng Tây 10K Trái Tim Đôi Đính Đá",     cat: "day-chuyen", material: ["ngoc-trai","bac-925"],  price: 9600000,  oldPrice: null,     rating: 4, reviews: 73,  image: "images/Vòng Cổ Vàng Tây 10K Trái Tim Đôi Đính Đá.jpg", badge: "",     desc: "Vòng Cổ Vàng Tây 10K Trái Tim Đôi Đính Đá" },
  { id: 4,  name: "Bông Tai Bạc Ý 925 Hình Hoa Tuyết Lấp Lánh",      cat: "bong-tai",   material: ["da-quy","vang-18k"],    price: 18300000, oldPrice: 21000000, rating: 5, reviews: 211, image: "images/Bông Tai Bạc Ý 925 Hình Hoa Tuyết Lấp Lánh.jpg", badge: "new", desc: "Bông Tai Bạc Ý 925 Hình Hoa Tuyết Lấp Lánh"},
  { id: 5,  name: "Nhẫn Đôi Bạc Cao Cấp Vô Cực Tình Yêu Pink",   cat: "nhan",       material: ["vang-18k","kim-cuong"], price: 32500000, oldPrice: null,     rating: 5, reviews: 64,  image: "images/Nhẫn Đôi Bạc Cao Cấp Vô Cực Tình Yêu Pink.jpg", badge: "new",  desc: "Nhẫn Đôi Bạc Cao Cấp Vô Cực Tình Yêu Pink.jpg" },
  { id: 6,  name: "Vòng Tay Bạc S925 Phong Cách Pandora Charm Bướm",      cat: "vong",       material: ["bac-925"],              price: 3200000,  oldPrice: 3800000,  rating: 4, reviews: 142, image: "images/Vòng Tay Bạc S925 Phong Cách Pandora Charm Bướm.jpg", badge: "sale", desc: "Vòng Tay Bạc S925 Phong Cách Pandora Charm Bướm" },
  { id: 7,  name: "Dây Chuyền Bạc S925 Trăng Khuyết Ôm Trái Tim",  cat: "day-chuyen", material: ["vang-18k"],             price: 6800000,  oldPrice: null,     rating: 4, reviews: 58,  image: "images/Dây Chuyền Bạc S925 Trăng Khuyết Ôm Trái Tim.jpg", badge: "",     desc: "Dây Chuyền Bạc S925 Trăng Khuyết Ôm Trái Tim" },
  { id: 8,  name: "Bông Tai Bạc S925 Đính Đá Bạch Kim Giọt Lệ",  cat: "bong-tai",   material: ["vang-18k","kim-cuong"], price: 7400000,  oldPrice: 8200000,  rating: 5, reviews: 187, image: "images/Bông Tai Bạc S925 Đính Đá Bạch Kim Giọt Lệ.jpg", badge: "sale", desc: "Bông Tai Bạc S925 Đính Đá Bạch Kim Giọt Lệ" },
  { id: 9,  name: "Nhẫn Bạc Ý Khảm Kim Cương Moissanite Hoa Đào", cat: "nhan",       material: ["bac-925","da-quy"],     price: 2800000,  oldPrice: null,     rating: 4, reviews: 39,  image: "images/Nhẫn Bạc Ý Khảm Kim Cương Moissanite Hoa Đào.jpg", badge: "",     desc: "NNhẫn Bạc Ý Khảm Kim Cương Moissanite Hoa Đào" },
  { id: 10, name: "Lắc Tay Vàng Tây 10K Phối Đá Cẩm Thạch Mix Charm",      cat: "vong",       material: ["vang-18k"],             price: 5600000,  oldPrice: 6200000,  rating: 4, reviews: 27,  image: "images/Lắc Tay Vàng Tây 10K Phối Đá Cẩm Thạch Mix Charm.jpg", badge: "sale", desc: "Lắc Tay Vàng Tây 10K Phối Đá Cẩm Thạch Mix Charm" },
  { id: 11, name: "Dây Chuyền Bạc Ý 925 Kép Thiên Nga Đính Đá",     cat: "day-chuyen", material: ["vang-18k","kim-cuong"], price: 21500000, oldPrice: 24900000, rating: 5, reviews: 102, image: "images/Dây Chuyền Bạc Ý 925 Kép Thiên Nga Đính Đá.jpg", badge: "new",  desc: "Dây Chuyền Bạc Ý 925 Kép Thiên Nga Đính Đá.jpg" },
  { id: 12, name: "Bông Tai Vàng Tây 10K Dáng Dài Giọt Nước",    cat: "bong-tai",   material: ["ngoc-trai","bac-925"],  price: 2100000,  oldPrice: null,     rating: 4, reviews: 84,  image: "images/Bông Tai Vàng Tây 10K Dáng Dài Giọt Nước.jpg", badge: "",     desc: "Bông Tai Vàng Tây 10K Dáng Dài Giọt Nước.jpg" },
  { id: 13, name: "Nhẫn Vàng Trắng 10K Vương Miện Hoàng Gia", cat: "nhan",       material: ["vang-18k"],             price: 11900000, oldPrice: 13500000, rating: 5, reviews: 56,  image: "images/Nhẫn Vàng Trắng 10K Vương Miện Hoàng Gia.jpg", badge: "sale", desc: "Nhẫn Vàng Trắng 10K Vương Miện Hoàng Gia" },
  { id: 14, name: "Vòng Cổ Bạc Ý Cỏ 4 Lá May Mắn Đá Đen Onyx",      cat: "day-chuyen", material: ["da-quy","bac-925"],     price: 4300000,  oldPrice: null,     rating: 4, reviews: 31,  image: "images/Vòng Cổ Bạc Ý Cỏ 4 Lá May Mắn Đá Đen Onyx.jpg", badge: "",     desc: "Vòng Cổ Bạc Ý Cỏ 4 Lá May Mắn Đá Đen Onyx" },
  { id: 15, name: "Bông Tai Bạc S925 Hình Thiên Nga Đính Đá", cat: "bong-tai", material: ["vang-18k","kim-cuong"], price: 27600000, oldPrice: null,   rating: 5, reviews: 19,  image: "images/Bông Tai Bạc S925 Hình Thiên Nga Đính Đá.jpg", badge: "new", desc: "Bông Tai Bạc S925 Hình Thiên Nga Đính Đá" },
  { id: 16, name: "Lắc Tay Bạc S925 Hoa Đào Đá Hồng Thạch Anh",          cat: "vong",      material: ["bac-925"],              price: 1800000,  oldPrice: 2200000,  rating: 4, reviews: 67,  image: "images/Lắc Tay Bạc S925 Hoa Đào Đá Hồng Thạch Anh.jpg", badge: "sale", desc: "Lắc Tay Bạc S925 Hoa Đào Đá Hồng Thạch Anh" }
];

/* ══════════════════════════════════════════
   0.5. TỰ ĐỘNG HIỂN THỊ CÁC SẢN PHẨM BÁN CHẠY TRÊN TRANG bst.html
   ══════════════════════════════════════════ */
(function initBestSellers() {
  const renderBestSellers = () => {
    const grid = document.getElementById("bestSellersGrid");
    if (!grid) return;

    const products = window.Lumia_PRODUCTS || [];
    const bestSellers = products.slice(0, 4);

    const CAT_LABELS = {
      "nhan": "Nhẫn Kim Cương",
      "vong": "Vòng & Lắc Tay",
      "day-chuyen": "Dây Chuyền",
      "bong-tai": "Bông Tai"
    };

    function formatVND(num) {
      return num.toLocaleString("vi-VN") + "₫";
    }

    function renderStars(rating) {
      let stars = "";
      for (let i = 1; i <= 5; i++) {
        stars += i <= rating ? "★" : "☆";
      }
      return stars;
    }

    grid.innerHTML = "";

    bestSellers.forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.dataset.id = p.id;

      let badgeHTML = "";
      if (p.badge === "new") {
        const badgeText = p.id === 4 ? "Hot" : "Mới";
        badgeHTML = `<span class="badge-new">${badgeText}</span>`;
      } else if (p.badge === "sale" && p.oldPrice) {
        const percent = Math.round((1 - p.price / p.oldPrice) * 100);
        badgeHTML = `<span class="badge-sale">-${percent}%</span>`;
      }

      const priceHTML = p.oldPrice
        ? `<span class="price-new">${formatVND(p.price)}</span><span class="price-old">${formatVND(p.oldPrice)}</span>`
        : `<span class="price-new">${formatVND(p.price)}</span>`;

      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy"/>
          ${badgeHTML}
          <div class="product-actions">
            <button title="Yêu thích"><i class="fa fa-heart"></i></button>
            <button title="Thêm vào giỏ"><i class="fa fa-shopping-bag"></i></button>
          </div>
        </div>
        <div class="product-info">
          <span class="product-cat">${CAT_LABELS[p.cat] || p.cat}</span>
          <h4>${p.name}</h4>
          <div class="stars">${renderStars(p.rating)} <span>(${p.reviews})</span></div>
          <div class="product-price">${priceHTML}</div>
        </div>
      `;
      grid.appendChild(card);
    });
  };

  // Chạy đồng bộ nếu DOM đã được phân tích cú pháp, hoặc trì hoãn cho đến khi DOMContentLoaded kích hoạt
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderBestSellers);
  } else {
    renderBestSellers();
  }
})();

/* ══════════════════════════════════════════
   1. MENU HAMBURGER (Bật/tắt thanh điều hướng trên thiết bị di động)
   ══════════════════════════════════════════ */
(function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const mainNav   = document.getElementById("mainNav");

  if (!hamburger || !mainNav) return;

  hamburger.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);

    const spans = hamburger.querySelectorAll("span");
    if (isOpen) {
      spans[0].style.transform = "translateY(7px) rotate(45deg)";
      spans[1].style.opacity   = "0";
      spans[2].style.transform = "translateY(-7px) rotate(-45deg)";
    } else {
      spans[0].style.transform = "";
      spans[1].style.opacity   = "";
      spans[2].style.transform = "";
    }
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      const spans = hamburger.querySelectorAll("span");
      spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    });
  });

  document.addEventListener("click", e => {
    if (!hamburger.contains(e.target) && !mainNav.contains(e.target)) {
      mainNav.classList.remove("open");
      const spans = hamburger.querySelectorAll("span");
      spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    }
  });
})();


/* ══════════════════════════════════════════
   2. (đã loại bỏ sticky header — sử dụng định vị tương đối)
   ══════════════════════════════════════════ */


/* ══════════════════════════════════════════
   3. NÚT CUỘN LÊN ĐẦU TRANG
   ══════════════════════════════════════════ */
(function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 150) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();


/* ══════════════════════════════════════════
   4. BỘ TRÌNH CHIẾU ĐÁNH GIÁ CỦA KHÁCH HÀNG
   ══════════════════════════════════════════ */
(function initSlider() {
  const slides = document.querySelectorAll(".testimonial");
  const dots   = document.querySelectorAll(".dot");
  if (!slides.length) return;

  let current   = 0;
  let autoTimer = null;

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function stopAuto() { clearInterval(autoTimer); }

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      stopAuto();
      goTo(parseInt(dot.dataset.index));
      startAuto();
    });
  });

  startAuto();
})();


/* ══════════════════════════════════════════
   5. BIỂU MẪU ĐẶT HÀNG — Kiểm tra dữ liệu & Gửi (ĐÃ SỬA LỖI KHÔNG HIỂN THỊ)
   ══════════════════════════════════════════ */
(function initForm() {
  const form        = document.getElementById("orderForm");
  const modal       = document.getElementById("modalOverlay");
  const modalClose  = document.getElementById("modalClose");
  const modalCloseB = document.getElementById("modalCloseBtn");
  const modalName   = document.getElementById("modalName");
  const modalPhone  = document.getElementById("modalPhone");

  if (!form) return;

  // Xóa bớt các hàm tạo thẻ lỗi phức tạp gây xung đột dữ liệu
  form.addEventListener("submit", e => {
    e.preventDefault(); // Chặn hành vi tải lại trang của form mặc định

    let valid = true;

    // 1. Kiểm tra các trường bắt buộc (Họ tên, SĐT, Email, Loại sản phẩm)
    const requiredFields = form.querySelectorAll("[required]");
    requiredFields.forEach(field => {
      if (field.type === "checkbox" && !field.checked) {
        field.setCustomValidity("Bạn cần tích chọn đồng ý với điều khoản dịch vụ.");
        field.reportValidity();
        valid = false;
      } else if (!field.value.trim()) {
        field.setCustomValidity("Vui lòng điền đầy đủ thông tin vào ô này.");
        field.reportValidity();
        valid = false;
      } else {
        field.setCustomValidity(""); // Định trạng thái hợp lệ
      }
    });

    // Nếu dữ liệu nhập vào chưa đúng hoặc bị thiếu ô bắt buộc, dừng xử lý tại đây
    if (!valid) return;

    // 2. XỬ LÝ KHI ĐĂNG KÝ / ĐẶT HÀNG THÀNH CÔNG
    const nameInput  = document.getElementById("fullname");
    const phoneInput = document.getElementById("phone");
    
    // Gán dữ liệu tên và SĐT vào ô thông báo Modal của bạn
    if (modalName && nameInput)  modalName.textContent  = nameInput.value.trim() || "bạn";
    if (modalPhone && phoneInput) modalPhone.textContent = phoneInput.value.trim() || "";

    // Kích hoạt hiển thị Modal Overlay đen lộng lẫy lên màn hình
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden"; // Khóa cuộn trang nền phía sau
    }

    // Đồng thời gọi hàm hiển thị Toast thông báo nhanh (Nếu có sẵn trong mục 10)
    if (typeof showToast === "function") {
      showToast("✓ Đăng ký đặt hàng thành công!");
    }

    // Làm sạch toàn bộ các ô nhập dữ liệu của form sau khi gửi thành công
    form.reset();
  });

  // Sự kiện đóng hộp thông báo Modal khi ấn nút hoặc ấn ra ngoài nền
  function closeModal() {
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = ""; // Mở lại cuộn trang
    }
  }

  if (modalClose)  modalClose.addEventListener("click", closeModal);
  if (modalCloseB) modalCloseB.addEventListener("click", closeModal);
  if (modal) modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

  // Nhấn nút ESC trên bàn phím cũng đóng được thông báo
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
})();
/* ══════════════════════════════════════════
   6. BỘ QUAN SÁT GIAO NHAU (INTERSECTION OBSERVER) — Hiển thị khi cuộn trang
   ══════════════════════════════════════════ */
(function initReveal() {
  const targets = document.querySelectorAll(
    ".cat-card, .product-card, .service-item, .stat, .about-text p, .footer-col"
  );

  if (!targets.length || !("IntersectionObserver" in window)) return;

  // Đặt trạng thái ẩn ban đầu
  targets.forEach(el => {
    el.style.opacity   = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Hiệu ứng xuất hiện so le cho các thẻ sản phẩm
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.opacity   = "1";
          entry.target.style.transform = "translateY(0)";
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  targets.forEach(el => observer.observe(el));
})();


/* ══════════════════════════════════════════
   7. HỆ THỐNG DANH SÁCH YÊU THÍCH — Ngăn kéo & Quản lý trạng thái
   ══════════════════════════════════════════ */
(function initWishlistSystem() {
  const wishlistToggleBtn = document.getElementById("wishlistToggleBtn");
  const wishlistSidebar   = document.getElementById("wishlistSidebar");
  const wishlistOverlay   = document.getElementById("wishlistOverlay");
  const wishlistClose     = document.getElementById("wishlistClose");
  const wishlistContinue  = document.getElementById("wishlistContinue");
  const wishlistBadge     = document.getElementById("wishlistBadge");
  const container         = document.getElementById("wishlistItemsContainer");
  const addAllToCartBtn   = document.getElementById("wishlistAddAllToCart");

  const WISHLIST_KEY = "Lumia_wishlist";

  // Tải danh sách yêu thích từ localStorage
  function loadWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* ignore */ }
    return [];
  }

  // Lưu danh sách yêu thích vào localStorage
  function saveWishlist() {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    updateWishlistUI();
  }

  let wishlist = loadWishlist();

  // Hàm bổ trợ để định dạng tiền tệ
  function formatVND(num) {
    return num.toLocaleString("vi-VN") + "₫";
  }

  // Mở ngăn kéo danh sách yêu thích
  function openWishlist(e) {
    if (e) e.preventDefault();
    if (wishlistSidebar && wishlistOverlay) {
      wishlistSidebar.classList.add("open");
      wishlistOverlay.classList.add("active");
      document.body.style.overflow = "hidden"; // Khóa cuộn trang nền
      renderWishlist();
    }
  }

  // Đóng ngăn kéo danh sách yêu thích
  function closeWishlist() {
    if (wishlistSidebar && wishlistOverlay) {
      wishlistSidebar.classList.remove("open");
      wishlistOverlay.classList.remove("active");
      document.body.style.overflow = ""; // Mở lại cuộn trang
    }
  }

  if (wishlistToggleBtn) wishlistToggleBtn.addEventListener("click", openWishlist);
  if (wishlistClose) wishlistClose.addEventListener("click", closeWishlist);
  if (wishlistOverlay) wishlistOverlay.addEventListener("click", closeWishlist);
  if (wishlistContinue) wishlistContinue.addEventListener("click", closeWishlist);

  // Kiểm tra xem sản phẩm có được yêu thích hay không
  function isFavorite(name) {
    return wishlist.some(item => item.name.trim() === name.trim());
  }

  // Bật/tắt trạng thái yêu thích của sản phẩm
  function toggleWishlistProduct(product) {
    const idx = wishlist.findIndex(item => item.name.trim() === product.name.trim());
    if (idx !== -1) {
      wishlist.splice(idx, 1);
      showToast("✗ Đã xóa khỏi danh sách yêu thích!");
    } else {
      wishlist.push({
        id: product.id || "fav-" + Date.now(),
        name: product.name.trim(),
        price: product.price,
        image: product.image
      });
      showToast("✓ Đã thêm vào danh sách yêu thích!");
    }
    saveWishlist();
  }

  // Cập nhật số lượng yêu thích và màu trái tim trên toàn trang
  function updateWishlistUI() {
    // 1. Số lượng trên biểu tượng (Badge count)
    if (wishlistBadge) {
      const count = wishlist.length;
      wishlistBadge.textContent = count;
      wishlistBadge.style.display = count > 0 ? "flex" : "none";
      if (count > 0) {
        wishlistBadge.animate([
          { transform: "scale(1)" },
          { transform: "scale(1.4)" },
          { transform: "scale(1)" }
        ], { duration: 300, easing: "ease-out" });
      }
    }

    // 2. Quét tất cả thẻ sản phẩm trên trang và cập nhật kiểu trái tim
    document.querySelectorAll(".product-card").forEach(card => {
      const nameEl = card.querySelector(".product-info h4");
      if (!nameEl) return;
      const name = nameEl.textContent.trim();
      const favBtn = card.querySelector(".product-actions button[title='Yêu thích']") || 
                     card.querySelector(".product-actions button[title='Bỏ yêu thích']");
      if (!favBtn) return;
      const icon = favBtn.querySelector("i");
      if (!icon) return;

      if (isFavorite(name)) {
        icon.style.color = "#c0392b";
        favBtn.title = "Bỏ yêu thích";
        favBtn.classList.add("active");
      } else {
        icon.style.color = "";
        favBtn.title = "Yêu thích";
        favBtn.classList.remove("active");
      }
    });
  }

  // Hiển thị sản phẩm yêu thích bên trong ngăn kéo
  function renderWishlist() {
    if (!container) return;

    if (wishlist.length === 0) {
      container.innerHTML = `
        <div class="wishlist-empty">
          <i class="fa fa-heart"></i>
          <p>Danh sách yêu thích đang trống.</p>
        </div>
      `;
      if (addAllToCartBtn) addAllToCartBtn.style.display = "none";
      return;
    }

    if (addAllToCartBtn) addAllToCartBtn.style.display = "block";
    container.innerHTML = "";

    wishlist.forEach((item, index) => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "wishlist-item";
      itemDiv.innerHTML = `
        <div class="wishlist-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="wishlist-item-details">
          <h4 class="wishlist-item-title">${item.name}</h4>
          <span class="wishlist-item-price">${formatVND(item.price)}</span>
        </div>
        <div class="wishlist-item-actions">
          <button class="wishlist-item-add-to-cart" data-index="${index}" title="Thêm vào giỏ hàng">
            <i class="fa fa-shopping-bag"></i>
          </button>
          <button class="wishlist-item-remove" data-index="${index}" title="Xóa">
            <i class="fa fa-trash-alt"></i>
          </button>
        </div>
      `;
      container.appendChild(itemDiv);
    });

    // Sự kiện nhấp thêm vào giỏ hàng từ danh sách yêu thích
    container.querySelectorAll(".wishlist-item-add-to-cart").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        const item = wishlist[idx];
        if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
          window.LumiaCart.add({
            id: item.id || "product-" + Date.now(),
            name: item.name,
            price: item.price,
            image: item.image
          });
          window.LumiaCart.open();
          closeWishlist();
        } else {
          showToast(`✓ Đã thêm "${item.name}" vào giỏ hàng!`);
        }
      });
    });

    // Sự kiện xóa sản phẩm khỏi danh sách yêu thích
    container.querySelectorAll(".wishlist-item-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        wishlist.splice(idx, 1);
        saveWishlist();
        renderWishlist();
      });
    });
  }

  // Sự kiện nhấp thêm tất cả vào giỏ hàng
  if (addAllToCartBtn) {
    addAllToCartBtn.addEventListener("click", () => {
      if (wishlist.length === 0) return;
      if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
        wishlist.forEach(item => {
          window.LumiaCart.add({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image
          });
        });
        window.LumiaCart.open();
        closeWishlist();
      }
    });
  }

  // Cơ chế ủy quyền sự kiện (Event Delegation) khi nhấp biểu tượng trái tim trên thẻ sản phẩm
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".product-actions button[title='Yêu thích']") || 
                e.target.closest(".product-actions button[title='Bỏ yêu thích']");
    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    const card = btn.closest(".product-card");
    if (!card) return;

    const img = card.querySelector(".product-img-wrap img")?.getAttribute("src") || "";
    const name = card.querySelector(".product-info h4")?.textContent || "";
    const priceText = card.querySelector(".price-new")?.textContent || "0";
    
    // Phân tích cú pháp giá tiền từ chuỗi văn bản
    const price = parseInt(priceText.replace(/[^0-9]/g, "")) || 0;

    toggleWishlistProduct({
      name: name,
      price: price,
      image: img
    });

    // Hiệu ứng nảy động của biểu tượng trái tim khi nhấp
    btn.animate([
      { transform: "scale(1)" },
      { transform: "scale(1.35)" },
      { transform: "scale(1)" }
    ], { duration: 350, easing: "ease-out" });
  });

  // API Danh sách yêu thích toàn cục để các tập lệnh khác sử dụng (ví dụ: sanpham.js)
  window.LumiaWishlist = {
    has: function(name) {
      return isFavorite(name);
    },
    toggle: function(product) {
      toggleWishlistProduct(product);
    },
    open: openWishlist,
    close: closeWishlist,
    render: renderWishlist,
    getItems: function() {
      return wishlist;
    },
    updateUI: updateWishlistUI
  };

  // Đồng bộ hóa trạng thái và hiển thị số lượng yêu thích khi tải trang
  document.addEventListener("DOMContentLoaded", () => {
    updateWishlistUI();
  });

  // Chạy cập nhật giao diện ngay lập tức đề phòng DOM đã tải xong trước đó
  updateWishlistUI();
})();


/* ══════════════════════════════════════════
   8. TIÊU ĐỀ — Đánh dấu liên kết menu đang hoạt động khi cuộn trang
   ══════════════════════════════════════════ */
(function initActiveNav() {
  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll(".main-nav a[href^='#']");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = "";
          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.style.color = "var(--gold-dark)";
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
})();


/* ══════════════════════════════════════════
   9. NGĂN KÉO GIỎ HÀNG — Giỏ hàng tương tác bên hông
   ══════════════════════════════════════════ */
(function initCartDrawer() {
  const cartToggleBtn = document.querySelector('a[title="Giỏ hàng"]');
  const cartSidebar    = document.getElementById("cartSidebar");
  const cartOverlay    = document.getElementById("cartOverlay");
  const cartClose      = document.getElementById("cartClose");
  const cartContinue   = document.getElementById("cartContinue");
  const cartBadge      = document.getElementById("cartBadge");
  const container      = document.getElementById("cartItemsContainer");
  const subtotalEl     = document.getElementById("cartSubtotal");

  if (!cartSidebar || !cartOverlay) return;

  // Giỏ hàng được lưu trong localStorage để dùng chung trên mọi trang
  const CART_KEY = "Lumia_cart";

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* ignore */ }

    // Mặc định giỏ hàng trống khi lần đầu truy cập
    return [];
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  let cart = loadCart();

  // Mở giỏ hàng
  function openCart(e) {
    if (e) e.preventDefault();
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Khóa cuộn trang nền
    renderCart();
  }

  // Đóng giỏ hàng
  function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Mở lại cuộn trang
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener("click", openCart);
  if (cartClose) cartClose.addEventListener("click", closeCart);
  if (cartOverlay) cartOverlay.addEventListener("click", closeCart);
  if (cartContinue) cartContinue.addEventListener("click", closeCart);

  // Định dạng số tiền tệ sang VND
  function formatVND(num) {
    return num.toLocaleString("vi-VN") + "₫";
  }

  // Render HTML giỏ hàng
  function renderCart() {
    if (!container) return;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i class="fa fa-shopping-bag"></i>
          <p>Giỏ hàng của bạn đang trống.</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = "0₫";
      if (cartBadge) cartBadge.textContent = "0";
      return;
    }

    container.innerHTML = "";
    let total = 0;
    let totalQty = 0;

    cart.forEach((item, index) => {
      total += item.price * item.qty;
      totalQty += item.qty;

      const itemDiv = document.createElement("div");
      itemDiv.className = "cart-item";
      itemDiv.innerHTML = `
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <span class="cart-item-price">${formatVND(item.price)}</span>
          <div class="cart-qty-selector">
            <button class="cart-qty-btn minus" data-index="${index}">−</button>
            <span class="cart-qty-val">${item.qty}</span>
            <button class="cart-qty-btn plus" data-index="${index}">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-index="${index}" title="Xóa">
          <i class="fa fa-trash-alt"></i>
        </button>
      `;
      container.appendChild(itemDiv);
    });

    if (subtotalEl) subtotalEl.textContent = formatVND(total);
    if (cartBadge) {
      cartBadge.textContent = totalQty;
      // Hiệu ứng nảy badge khi thay đổi
      cartBadge.animate([
        { transform: "scale(1)" },
        { transform: "scale(1.4)" },
        { transform: "scale(1)" }
      ], { duration: 300, easing: "ease-out" });
    }

    // Gán sự kiện cho các nút trong giỏ hàng
    container.querySelectorAll(".cart-qty-btn.plus").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        cart[idx].qty++;
        saveCart();
        renderCart();
      });
    });

    container.querySelectorAll(".cart-qty-btn.minus").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        if (cart[idx].qty > 1) {
          cart[idx].qty--;
        } else {
          cart.splice(idx, 1); // Xóa nếu số lượng về 0
        }
        saveCart();
        renderCart();
      });
    });

    container.querySelectorAll(".cart-item-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        cart.splice(idx, 1);
        saveCart();
        renderCart();
      });
    });
  }

  // Lắng nghe sự kiện Thêm vào giỏ hàng ở các sản phẩm ngoài trang (dùng event delegation)
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".product-actions button[title='Thêm vào giỏ']");
    if (!btn) return;

    e.preventDefault();
    
    const card = btn.closest(".product-card");
    if (!card) return;

    const img = card.querySelector(".product-img-wrap img")?.getAttribute("src") || "";
    const name = card.querySelector(".product-info h4")?.textContent || "";
    const priceText = card.querySelector(".price-new")?.textContent || "0";
    
    // Parse số từ chuỗi giá ví dụ "24.800.000₫" -> 24800000
    const price = parseInt(priceText.replace(/[^0-9]/g, "")) || 0;

    // Kiểm tra sản phẩm đã có trong giỏ chưa
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.qty++;
    } else {
      cart.push({
        id: "item-" + Date.now(),
        name: name,
        price: price,
        image: img,
        qty: 1
      });
    }

    // Render lại và tự động trượt mở giỏ hàng ra báo hiệu thành công
    saveCart();
    renderCart();
    openCart();

    // Toast thông báo nổi lên góc dưới
    showToast("✓ Đã thêm " + name + " vào giỏ hàng!");
  });

  // Hàm thêm sản phẩm vào giỏ hàng (dùng chung cho các trang khác, vd: sanpham.html)
  function addItemToCart(item) {
    const qtyToAdd = item.qty || 1;
    const existingItem = cart.find(i => i.id === item.id || i.name === item.name);
    if (existingItem) {
      existingItem.qty += qtyToAdd;
    } else {
      cart.push({
        id: item.id || ("item-" + Date.now()),
        name: item.name,
        price: item.price,
        image: item.image,
        qty: qtyToAdd
      });
    }
    saveCart();
    renderCart();
  }

  // API toàn cục để các trang khác (vd: sanpham.html) thêm vào giỏ hàng
  window.LumiaCart = {
    add: function (item) {
      addItemToCart(item);
    },
    open: openCart,
    render: renderCart,
    getItems: function () {
      return cart;
    }
  };

  // Khởi chạy render lần đầu
  renderCart();
})();

// Click vào card sản phẩm chuyển hướng sang trang chi tiết chitiet.html
document.body.addEventListener("click", (e) => {
  if (e.target.closest(".product-actions") || e.target.closest(".bst-product-actions") || e.target.closest(".wishlist-item-remove") || e.target.closest(".cart-item-remove")) {
    return;
  }
  const card = e.target.closest(".product-card") || e.target.closest(".bst-product-card");
  if (card) {
    const id = card.dataset.id;
    if (id) {
      window.location.href = `chitiet.html?id=${id}`;
    }
  }
});


/* ══════════════════════════════════════════
   10. THÔNG BÁO TOAST (THÔNG BÁO NHANH NỔI LÊN)
   ══════════════════════════════════════════ */
function showToast(msg) {
  // Loại bỏ thông báo cũ nếu đang hiển thị
  const old = document.querySelector(".Lumia-toast");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.className = "Lumia-toast";
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%) translateY(20px);
    background: var(--dark); color: var(--gold); padding: 12px 28px;
    border-radius: 30px; font-family: var(--ff-sans); font-size: 0.82rem;
    letter-spacing: 0.08em; border: 1px solid var(--border);
    box-shadow: 0 8px 32px rgba(0,0,0,0.3); z-index: 9999;
    opacity: 0; transition: all 0.35s ease; pointer-events: none;
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity   = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });
  setTimeout(() => {
    toast.style.opacity   = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}


/* ══════════════════════════════════════════
   11. CUỘN TRANG MƯỢT MÀ cho tất cả các liên kết neo
   ══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const headerH = document.querySelector(".site-header")?.offsetHeight || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});


/* ══════════════════════════════════════════
   12. HIỆU ỨNG CHỮ CHẠY — Tạm dừng khi di chuột qua
   ══════════════════════════════════════════ */
(function initTicker() {
  const track = document.querySelector(".ticker-track");
  if (!track) return;
  track.addEventListener("mouseenter", () => track.style.animationPlayState = "paused");
  track.addEventListener("mouseleave", () => track.style.animationPlayState = "running");
})();


/* ══════════════════════════════════════════
   13. LƯỚI ẢNH INSTAGRAM — Hiển thị ảnh phóng to (Lightbox) khi nhấp
   ══════════════════════════════════════════ */
(function initInstaLightbox() {
  const imgs = document.querySelectorAll(".insta-grid img");
  if (!imgs.length) return;

  imgs.forEach(img => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => {
      const lb = document.createElement("div");
      lb.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:9999;
        display:flex;align-items:center;justify-content:center;cursor:zoom-out;
        animation: fadeIn 0.3s ease;
      `;
      const image = document.createElement("img");
      image.src = img.src;
      image.style.cssText = "max-width:90vw;max-height:85vh;object-fit:contain;border-radius:2px;box-shadow:0 20px 80px rgba(0,0,0,0.5);";
      lb.appendChild(image);
      document.body.appendChild(lb);
      document.body.style.overflow = "hidden";
      lb.addEventListener("click", () => {
        lb.remove();
        document.body.style.overflow = "";
      });
    });
  });
})();


/* ══════════════════════════════════════════
   13.5. THANH TÌM KIẾM THẢ XUỐNG Ở TIÊU ĐỀ (TIỆN ÍCH PREMIUM CAO CẤP)
   ══════════════════════════════════════════ */
(function initHeaderSearch() {
  const searchDropdownHTML = `
    <div class="search-dropdown" id="headerSearchDropdown">
      <div class="search-container">
        <div class="search-input-wrapper">
          <i class="fa fa-search search-input-icon"></i>
          <input type="text" id="headerSearchInput" placeholder="" autocomplete="off">
          <button id="headerSearchClear" style="display:none;" title="Xóa từ khóa"><i class="fa fa-times-circle"></i></button>
        </div>
        <div class="search-results-wrapper">
          <div class="search-suggestions" id="searchSuggestions">
            <div class="suggestion-title">Tìm kiếm phổ biến</div>
            <div class="suggestion-tags">
              <span class="tag" data-query="Nhẫn">Nhẫn kim cương</span>
              <span class="tag" data-query="Lắc tay">Lắc tay</span>
              <span class="tag" data-query="Dây chuyền">Dây chuyền</span>
              <span class="tag" data-query="Ruby">Ruby</span>
              <span class="tag" data-query="Vàng 18K">Vàng 18K</span>
            </div>
          </div>
          <div class="search-results-grid" id="headerSearchResults" style="display:none;"></div>
          <div class="search-no-results" id="headerSearchNoResults" style="display:none;">
            <i class="fa fa-gem"></i>
            <p>Không tìm thấy sản phẩm nào khớp với từ khóa "<span id="noResultsKeyword"></span>"</p>
          </div>
          <a href="#" class="search-view-all" id="searchViewAll" style="display:none;">Xem tất cả sản phẩm</a>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", searchDropdownHTML);

  const searchDropdown = document.getElementById("headerSearchDropdown");
  const openBtn = document.getElementById("headerSearchIcon");
  const searchInput = document.getElementById("headerSearchInput");
  const clearBtn = document.getElementById("headerSearchClear");
  const resultsGrid = document.getElementById("headerSearchResults");
  const suggestions = document.getElementById("searchSuggestions");
  const noResults = document.getElementById("headerSearchNoResults");
  const noResultsKeyword = document.getElementById("noResultsKeyword");
  const viewAllBtn = document.getElementById("searchViewAll");

  if (!searchDropdown || !openBtn) return;

  // Cập nhật vị trí dropdown khớp với nút tìm kiếm
  function updateDropdownPosition() {
    if (!searchDropdown.classList.contains("active")) return;
    const rect = openBtn.getBoundingClientRect();
    searchDropdown.style.top = `${rect.bottom + window.scrollY + 12}px`;
    
    const width = 380;
    let left = rect.left + window.scrollX - width + 40; // lệch về bên trái nút
    if (left < 16) left = 16;
    if (left + width > window.innerWidth) {
      left = window.innerWidth - width - 16;
    }
    searchDropdown.style.left = `${left}px`;

    // Tính toán góc mũi tên chỉ vào nút tìm kiếm
    const arrowCenter = rect.left + window.scrollX + (rect.width / 2);
    const arrowOffset = arrowCenter - left;
    searchDropdown.style.setProperty('--arrow-left', `${arrowOffset}px`);
  }

  // Tải lại vị trí khi resize hoặc cuộn trang
  window.addEventListener("resize", updateDropdownPosition);
  window.addEventListener("scroll", updateDropdownPosition, { passive: true });

  // Toggle mở/đóng dropdown tìm kiếm
  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isActive = searchDropdown.classList.toggle("active");
    if (isActive) {
      updateDropdownPosition();
      setTimeout(() => searchInput.focus(), 100);
    } else {
      closeSearch();
    }
  });

  // Ngăn chặn đóng khi bấm trong dropdown
  searchDropdown.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Đóng dropdown tìm kiếm
  function closeSearch() {
    searchDropdown.classList.remove("active");
    searchInput.value = "";
    resultsGrid.innerHTML = "";
    resultsGrid.style.display = "none";
    noResults.style.display = "none";
    viewAllBtn.style.display = "none";
    clearBtn.style.display = "none";
    suggestions.style.display = "block";
  }

  // Đóng khi click ngoài dropdown
  document.addEventListener("click", () => {
    closeSearch();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchDropdown.classList.contains("active")) {
      closeSearch();
    }
  });

  // Xóa từ khóa
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchInput.focus();
      resultsGrid.innerHTML = "";
      resultsGrid.style.display = "none";
      noResults.style.display = "none";
      viewAllBtn.style.display = "none";
      clearBtn.style.display = "none";
      suggestions.style.display = "block";
    });
  }

  // Danh mục nhãn cho cat
  const CAT_LABELS = {
    "nhan": "Nhẫn Kim Cương",
    "vong": "Vòng & Lắc Tay",
    "day-chuyen": "Dây Chuyền",
    "bong-tai": "Bông Tai"
  };

  // Thực hiện tìm kiếm
  function performSearch(query) {
    query = query.trim().toLowerCase();
    if (!query) {
      resultsGrid.innerHTML = "";
      resultsGrid.style.display = "none";
      noResults.style.display = "none";
      viewAllBtn.style.display = "none";
      clearBtn.style.display = "none";
      suggestions.style.display = "block";
      return;
    }

    clearBtn.style.display = "block";
    suggestions.style.display = "none";

    const products = window.Lumia_PRODUCTS || [];
    const matched = products.filter(p => {
      const nameMatch = p.name.toLowerCase().includes(query);
      const descMatch = p.desc && p.desc.toLowerCase().includes(query);
      const catLabel = CAT_LABELS[p.cat] || "";
      const catMatch = catLabel.toLowerCase().includes(query);
      return nameMatch || descMatch || catMatch;
    });

    if (matched.length === 0) {
      resultsGrid.innerHTML = "";
      resultsGrid.style.display = "none";
      noResultsKeyword.textContent = query;
      noResults.style.display = "block";
      viewAllBtn.style.display = "none";
    } else {
      noResults.style.display = "none";
      resultsGrid.innerHTML = "";
      resultsGrid.style.display = "flex";

      // Chỉ hiển thị tối đa 5 sản phẩm ở kết quả tìm nhanh để đảm bảo thẩm mỹ
      const displayItems = matched.slice(0, 5);
      displayItems.forEach(p => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "search-result-item";

        const formattedPrice = p.price.toLocaleString("vi-VN") + "₫";
        const catLabel = CAT_LABELS[p.cat] || p.cat;

        itemDiv.innerHTML = `
          <img class="search-result-img" src="${p.image}" alt="${p.name}">
          <div class="search-result-info">
            <span class="search-result-cat">${catLabel}</span>
            <h4 class="search-result-name">${p.name}</h4>
            <div class="search-result-price">${formattedPrice}</div>
          </div>
          <div class="search-result-actions">
            <button class="btn-search-add" data-id="${p.id}" title="Thêm vào giỏ">
              <i class="fa fa-shopping-bag"></i> <span>Thêm</span>
            </button>
          </div>
        `;

        // Bấm vào tên/ảnh sẽ chuyển hướng sang trang sản phẩm với từ khóa đó để xem
        const infoArea = itemDiv.querySelector(".search-result-info");
        const imgEl = itemDiv.querySelector(".search-result-img");
        [infoArea, imgEl].forEach(el => {
          el.style.cursor = "pointer";
          el.addEventListener("click", () => {
            window.location.href = `sanpham.html?search=${encodeURIComponent(p.name)}`;
          });
        });

        // Bấm thêm vào giỏ hàng
        const addBtn = itemDiv.querySelector(".btn-search-add");
        addBtn.addEventListener("click", (event) => {
          event.stopPropagation();
          const cartItem = { id: "product-" + p.id, name: p.name, price: p.price, image: p.image };
          if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
            window.LumiaCart.add(cartItem);
            window.LumiaCart.open();
          } else {
            alert(`Đã thêm "${p.name}" vào giỏ hàng!`);
          }
        });

        resultsGrid.appendChild(itemDiv);
      });

      // Nút xem tất cả
      viewAllBtn.href = `sanpham.html?search=${encodeURIComponent(query)}`;
      viewAllBtn.textContent = `Xem tất cả ${matched.length} sản phẩm`;
      viewAllBtn.style.display = "block";
    }
  }

  // Lắng nghe sự kiện gõ
  let searchDebounce;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      performSearch(searchInput.value);
    }, 200);
  });

  // Hỗ trợ bấm Enter để tìm kiếm (chuyển hướng qua trang sanpham.html)
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const query = searchInput.value.trim();
      if (query) {
        window.location.href = `sanpham.html?search=${encodeURIComponent(query)}`;
      }
    }
  });

  // Hỗ trợ nhấn vào gợi ý
  document.querySelectorAll(".search-suggestions .tag").forEach(tag => {
    tag.addEventListener("click", (e) => {
      e.stopPropagation(); // ngăn sự kiện click document làm ẩn dropdown
      const q = tag.dataset.query;
      searchInput.value = q;
      performSearch(q);
    });
  });
})();


/* ══════════════════════════════════════════
   14. TẢI TRANG — Lời chào hiển thị trong Console
   ══════════════════════════════════════════ */
console.log(
  "%cLumia Fine Jewellery\n%cWebsite được thiết kế bởi sinh viên — Môn Thiết Kế Web",
  "color:#c8a96e;font-size:20px;font-weight:bold;font-family:serif;",
  "color:#888;font-size:12px;"
);


/* ══════════════════════════════════════════
   15. HỆ THỐNG HỘP THOẠI POPUP BỘ SƯU TẬP TOÀN CỤC
   ══════════════════════════════════════════ */
(function initGlobalBstPopup() {
  "use strict";

  // Tự động chèn mã HTML của popup bộ sưu tập nếu nó chưa tồn tại trên trang.
  const injectBstPopupHTML = () => {
    if (document.getElementById("bstOverlay")) return;

    const popupHTML = `
      <div class="bst-overlay" id="bstOverlay">
        <div class="bst-modal" id="bstModal">
          <div class="bst-modal-header">
            <div class="bst-modal-header-left">
              <div class="bst-modal-gem-icon"><i class="fa fa-gem"></i></div>
              <div>
                <h2 class="bst-modal-title" id="bstModalTitle">Bộ Sưu Tập</h2>
                <p class="bst-modal-subtitle" id="bstModalSubtitle">Lumia Fine Jewellery</p>
              </div>
            </div>
            <button class="bst-close" id="bstClose" title="Đóng"><i class="fa fa-times"></i></button>
          </div>
          <div class="bst-modal-divider">
            <div class="bst-modal-divider-line"></div>
            <span class="bst-modal-divider-gem">◆</span>
            <div class="bst-modal-divider-line"></div>
          </div>
          <div class="bst-modal-body">
            <p class="bst-count" id="bstCount">Đang tải...</p>
            <div class="bst-products-grid" id="bstProductsGrid"></div>
          </div>
          <div class="bst-modal-footer">
            <span class="bst-footer-note"><i class="fa fa-shield-alt" style="color:var(--gold,#c8a96e);margin-right:5px;"></i>Bảo hành chính hãng · Giao hàng toàn quốc</span>
            <a href="sanpham.html" class="bst-btn-view-all" id="bstViewAllBtn">
              <i class="fa fa-th-large"></i> Xem Tất Cả Sản Phẩm
            </a>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", popupHTML);
  };

  const CAT_LABELS = {
    "nhan":       "Nhẫn Kim Cương",
    "vong":       "Vòng & Lắc Tay",
    "day-chuyen": "Dây Chuyền",
    "bong-tai":   "Bông Tai"
  };

  function formatVND(n) {
    return n.toLocaleString('vi-VN') + '₫';
  }

  function renderStars(r) {
    let s = '';
    for (let i = 1; i <= 5; i++) s += i <= r ? '★' : '☆';
    return s;
  }

  function openPopup(cat) {
    injectBstPopupHTML();

    const overlay = document.getElementById('bstOverlay');
    const titleEl = document.getElementById('bstModalTitle');
    const subtitleEl = document.getElementById('bstModalSubtitle');
    const countEl = document.getElementById('bstCount');
    const grid = document.getElementById('bstProductsGrid');
    const viewAllBtn = document.getElementById('bstViewAllBtn');
    const closeBtn = document.getElementById('bstClose');

    const products = (window.Lumia_PRODUCTS || []).filter(p => p.cat === cat);
    const label = CAT_LABELS[cat] || cat;

    titleEl.textContent = label;
    subtitleEl.textContent = 'Bộ Sưu Tập · Lumia Fine Jewellery';
    countEl.innerHTML = `Tìm thấy <span>${products.length}</span> sản phẩm trong bộ sưu tập này`;
    viewAllBtn.href = `sanpham.html?cat=${cat}`;

    grid.innerHTML = '';
    products.forEach(p => {
      let badgeHTML = '';
      if (p.badge === 'new') {
        const txt = p.id === 4 ? 'Hot' : 'Mới';
        badgeHTML = `<span class="bst-badge bst-badge-new">${txt}</span>`;
      } else if (p.badge === 'sale' && p.oldPrice) {
        const pct = Math.round((1 - p.price / p.oldPrice) * 100);
        badgeHTML = `<span class="bst-badge bst-badge-sale">-${pct}%</span>`;
      }

      const priceHTML = p.oldPrice
        ? `<span class="bst-price-new">${formatVND(p.price)}</span><span class="bst-price-old">${formatVND(p.oldPrice)}</span>`
        : `<span class="bst-price-new">${formatVND(p.price)}</span>`;

      const card = document.createElement('div');
      card.className = 'bst-product-card';
      card.innerHTML = `
        <div class="bst-product-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy"/>
          ${badgeHTML}
          <div class="bst-product-actions">
            <button title="Yêu thích" data-action="wish" data-id="${p.id}"><i class="fa fa-heart"></i></button>
            <button title="Thêm vào giỏ" data-action="cart" data-id="${p.id}"><i class="fa fa-shopping-bag"></i></button>
          </div>
        </div>
        <div class="bst-product-info">
          <span class="bst-product-cat">${CAT_LABELS[p.cat] || p.cat}</span>
          <h4>${p.name}</h4>
          <div class="bst-product-stars">${renderStars(p.rating)} <span>(${p.reviews})</span></div>
          <div class="bst-product-price">${priceHTML}</div>
        </div>
      `;

      // Giỏ hàng
      card.querySelector('[data-action="cart"]').addEventListener('click', e => {
        e.stopPropagation();
        if (window.LumiaCart && typeof window.LumiaCart.add === 'function') {
          window.LumiaCart.add({ id: 'product-' + p.id, name: p.name, price: p.price, image: p.image });
          window.LumiaCart.open();
        } else if (typeof showToast === 'function') {
          showToast('✓ Đã thêm "' + p.name + '" vào giỏ hàng!');
        }
      });

      // Yêu thích
      card.querySelector('[data-action="wish"]').addEventListener('click', e => {
        e.stopPropagation();
        if (window.LumiaWishlist && typeof window.LumiaWishlist.toggle === 'function') {
          window.LumiaWishlist.toggle({ id: 'product-' + p.id, name: p.name, price: p.price, image: p.image });
        } else if (typeof showToast === 'function') {
          showToast('♡ Đã thêm vào danh sách yêu thích!');
        }
      });

      // Click card → sang trang chi tiết sản phẩm
      card.addEventListener('click', () => {
        window.location.href = `chitiet.html?id=${p.id}`;
      });

      grid.appendChild(card);
    });

    const closePopup = () => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    closeBtn.onclick = closePopup;
    overlay.onclick = e => { if (e.target === overlay) closePopup(); };

    const escHandler = e => {
      if (e.key === 'Escape') {
        closePopup();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Thiết lập sự kiện click sử dụng cơ chế ủy quyền sự kiện (Event Delegation)
  const initClickDelegation = () => {
    // 1. Dropdown links
    document.body.addEventListener("click", e => {
      const link = e.target.closest(".nav-cat-link");
      if (link) {
        e.preventDefault();
        const cat = link.dataset.cat;
        openPopup(cat);
      }
    });

    // 2. Category cards
    document.body.addEventListener("click", e => {
      const card = e.target.closest(".cat-card[data-cat]");
      if (card) {
        e.preventDefault();
        const cat = card.dataset.cat;
        openPopup(cat);
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initClickDelegation);
  } else {
    initClickDelegation();
  }
})();



/* =========================================
   JAVASCRIPT TRANG DANG KY (TACH BIET)
   ========================================= */
// Chuyển đổi tab lập trình bằng jQuery & API của Bootstrap
function switchTab(tab) {
  const $tabEl = $('#tab' + (tab === 'register' ? 'Register' : 'Login'));
  if ($tabEl.length) {
    bootstrap.Tab.getOrCreateInstance($tabEl[0]).show();
  }
}
function submitRegister() {
  const last = $("#reg-lastname").val().trim();
  const first = $("#reg-firstname").val().trim();
  const email = $("#reg-email").val().trim();
  const phone = $("#reg-phone").val() ? $("#reg-phone").val().trim() : "0827 339 795";
  const dob = $("#reg-dob").val() || "1995-10-15";
  const pass = $("#reg-password").val();
  const confirm = $("#reg-confirm").val();
  const agreed = $("#reg-agree").is(":checked");
  if (!last || !first) { if(typeof showToast==="function") showToast("✗ Vui lòng nhập họ tên đầy đủ!"); return; }
  if (!email) { if(typeof showToast==="function") showToast("✗ Vui lòng nhập email!"); return; }
  if (pass.length < 8) { if(typeof showToast==="function") showToast("✗ Mật khẩu phải có ít nhất 8 ký tự!"); return; }
  if (pass !== confirm) { if(typeof showToast==="function") showToast("✗ Mật khẩu xác nhận không khớp!"); return; }
  if (!agreed) { if(typeof showToast==="function") showToast("✗ Vui lòng đồng ý với điều khoản dịch vụ!"); return; }
  
  // Lưu thông tin người dùng vào localStorage
  const user = {
    fullname: last + " " + first,
    email: email,
    phone: phone,
    dob: dob,
    address: "123 Đồng Khởi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
    rank: "Hội Viên Mới",
    points: 100
  };
  localStorage.setItem('lumia_user', JSON.stringify(user));

  $("#regForm").hide();
  $("#regSuccess").addClass("active");
  if(typeof showToast==="function") showToast("✓ Chào mừng " + first + " đến với Lumia!");
  
  // Chuyển hướng tự động về trang tài khoản (hoặc trang được chỉ định) sau khi đăng ký thành công
  setTimeout(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const redirectUrl = urlParams.get('redirect') || 'taikhoan.html';
    window.location.href = redirectUrl;
  }, 2500);
}
function submitLogin() {
  const email = $("#login-email").val().trim();
  const pass = $("#login-password").val();
  if (!email || !pass) { if(typeof showToast==="function") showToast("✗ Vui lòng nhập đầy đủ thông tin!"); return; }
  
  // Lấy dữ liệu người dùng cũ nếu trùng email, hoặc tạo mới
  let user = JSON.parse(localStorage.getItem('lumia_user'));
  if (!user || user.email !== email) {
    user = {
      fullname: "Nguyễn Lan",
      email: email,
      phone: "0827 339 795",
      dob: "1995-10-15",
      address: "123 Đồng Khởi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
      rank: "Hội Viên Vàng",
      points: 12500
    };
  } else {
    // Đảm bảo các thuộc tính bắt buộc tồn tại
    if (!user.phone) user.phone = "0827 339 795";
    if (!user.dob) user.dob = "1995-10-15";
    if (!user.address) user.address = "123 Đồng Khởi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh";
    if (!user.rank) user.rank = "Hội Viên Vàng";
    if (!user.points) user.points = 12500;
  }
  localStorage.setItem('lumia_user', JSON.stringify(user));

  if(typeof showToast==="function") showToast("✓ Đăng nhập thành công!");
  
  // Chuyển hướng tự động về trang tài khoản (hoặc trang được chỉ định) sau khi đăng nhập thành công
  setTimeout(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const redirectUrl = urlParams.get('redirect') || 'taikhoan.html';
    window.location.href = redirectUrl;
  }, 1500);
}
function logoutUser() {
  localStorage.removeItem('lumia_user');
  if(typeof showToast==="function") showToast("✓ Đăng xuất tài khoản thành công!");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
}

// Kiểm tra phiên đăng nhập và cập nhật Header
(function initAuthHeader() {
  function checkLoginState() {
    const user = JSON.parse(localStorage.getItem('lumia_user'));
    const regBtns = document.querySelectorAll('.btn-register-header');
    
    regBtns.forEach(btn => {
      if (user) {
        btn.setAttribute('href', 'taikhoan.html');
        btn.setAttribute('title', 'Tài Khoản Của Tôi');
        
        // Cập nhật icon & text sang Tài Khoản
        const icon = btn.querySelector('i');
        if (icon) {
          icon.className = 'fa fa-user';
        }
        const text = btn.querySelector('span');
        if (text) {
          const nameParts = (user.fullname || 'Tài Khoản').trim().split(' ');
          const firstName = nameParts[nameParts.length - 1] || 'Tài Khoản';
          text.textContent = firstName;
        }
        
        // Thêm class active nếu đang ở trang tài khoản
        if (window.location.pathname.includes('taikhoan.html')) {
          btn.classList.add('active');
        } else if (window.location.pathname.includes('dangky.html')) {
          btn.classList.remove('active');
        }
      }
      btn.classList.add('ready');
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkLoginState);
  } else {
    checkLoginState();
  }
})();

/* =========================================
   JAVASCRIPT TRANG CHI TIET SAN PHAM (TACH BIET)
   ========================================= */
if (window.location.pathname.includes('chitiet.html')) {
/**
   * Lumia — Lập trình điều khiển trang Chi Tiết Sản Phẩm động
   */
  "use strict";

  const CAT_LABELS_DETAIL = {
    "nhan": "Nhẫn Kim Cương",
    "vong": "Vòng & Lắc Tay",
    "day-chuyen": "Dây Chuyền",
    "bong-tai": "Bông Tai"
  };

  function formatVNDDetail(num) {
    return num.toLocaleString("vi-VN") + "₫";
  }

  function renderStarsDetail(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += i <= rating ? "★" : "☆";
    }
    return stars;
  }

  document.addEventListener("DOMContentLoaded", () => {
    // 1. Phân tích tham số URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get("id"));

    const mainContainer = document.getElementById("productDetailMain");
    const tabsSection = document.getElementById("detailTabsSection");
    const relatedSection = document.getElementById("relatedProductsSection");

    // Lấy dữ liệu sản phẩm Lumia toàn cục từ script.js
    const products = window.Lumia_PRODUCTS || [];

    // Tìm sản phẩm khớp với ID
    const product = products.find(p => p.id === productId);

    if (!product) {
      // 2. HIỂN THỊ LỖI NẾU KHÔNG TÌM THẤY SẢN PHẨM
      document.title = "Không tìm thấy sản phẩm – Lumia";
      mainContainer.innerHTML = `
        <div class="not-found-container">
          <div class="not-found-icon"><i class="fa fa-exclamation-circle"></i></div>
          <h2>Sản phẩm không tồn tại</h2>
          <p>Xin lỗi, sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã được gỡ bỏ khỏi website của Lumia.</p>
          <a href="sanpham.html" class="btn-not-found">Quay lại cửa hàng</a>
        </div>
      `;
      tabsSection.style.display = "none";
      relatedSection.style.display = "none";
      return;
    }

    // 3. HIỂN THỊ ĐỘNG THÔNG TIN CHI TIẾT
    document.title = `${product.name} – Lumia Fine Jewellery`;

    // Cập nhật Breadcrumbs
    const breadcrumbContainer = document.getElementById("breadcrumbContainer");
    const catLabel = CAT_LABELS_DETAIL[product.cat] || product.cat;
    breadcrumbContainer.innerHTML = `
      <a href="index.html">Trang Chủ</a>
      <span class="divider">/</span>
      <a href="sanpham.html">Cửa Hàng</a>
      <span class="divider">/</span>
      <a href="sanpham.html?category=${product.cat}">${catLabel}</a>
      <span class="divider">/</span>
      <span class="current">${product.name}</span>
    `;

    // Xây dựng giao diện chính của cột thông tin sản phẩm
    let badgeHTML = "";
    if (product.badge === "new") {
      badgeHTML = `<span class="badge-new" style="position:absolute;top:15px;left:15px;background:var(--gold-dark);color:#fff;padding:4px 10px;font-size:0.7rem;font-weight:700;text-transform:uppercase;border-radius:2px;letter-spacing:0.06em;z-index:2;">Mới</span>`;
    } else if (product.badge === "sale" && product.oldPrice) {
      const percent = Math.round((1 - product.price / product.oldPrice) * 100);
      badgeHTML = `<span class="badge-sale" style="position:absolute;top:15px;left:15px;background:#c0392b;color:#fff;padding:4px 10px;font-size:0.7rem;font-weight:700;border-radius:2px;letter-spacing:0.06em;z-index:2;">-${percent}%</span>`;
    }

    const priceHTML = product.oldPrice
      ? `<span class="price-new">${formatVNDDetail(product.price)}</span><span class="price-old">${formatVNDDetail(product.oldPrice)}</span>`
      : `<span class="price-new">${formatVNDDetail(product.price)}</span>`;

    // Mô phỏng bộ sưu tập ảnh (thumbnails) dựa trên ảnh hiện tại
    const thumbImages = [
      product.image,
      "images/Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue.jpg",
      "images/Lắc Tay Bạc Ý 925 Đính Đá Saphia Xanh Lấp Lánh.jpg",
      "images/Bông Tai Bạc Ý 925 Hình Hoa Tuyết Lấp Lánh.jpg"
    ];

    let thumbsHTML = "";
    thumbImages.forEach((imgSrc, idx) => {
      const activeClass = idx === 0 ? "active" : "";
      thumbsHTML += `
        <div class="thumb-card ${activeClass}" data-index="${idx}">
          <img src="${imgSrc}" alt="Ảnh thu nhỏ ${idx + 1}" />
        </div>
      `;
    });

    mainContainer.innerHTML = `
      <div class="container">
        <div class="detail-grid">
          
          <!-- Cột trái: Gallery -->
          <div class="product-gallery">
            <div class="main-img-container" id="zoomContainer">
              ${badgeHTML}
              <img src="${product.image}" id="mainProductImg" alt="${product.name}" />
            </div>
            <div class="gallery-thumbs">
              ${thumbsHTML}
            </div>
          </div>

          <!-- Cột phải: Thông tin đặt hàng -->
          <div class="product-meta-wrap">
            <p class="meta-cat">${catLabel}</p>
            <h1 class="meta-title">${product.name}</h1>
            
            <div class="meta-rating">
              <span class="stars">${renderStarsDetail(product.rating)}</span>
              <span class="review-count">(${product.reviews} đánh giá từ khách hàng)</span>
            </div>

            <div class="meta-price">
              ${priceHTML}
            </div>

            <p class="meta-desc">
              ${product.desc || 'Sản phẩm trang sức cao cấp chế tác thủ công tinh tế từ Lumia. Đạt chuẩn chất lượng vàng cao cấp và đính đá quý thượng hạng đem lại vẻ đẹp kiêu sa và đẳng cấp.'}
            </p>

            <div class="variant-section">
              <!-- Chọn Cỡ (Size) -->
              <div class="variant-row">
                <p class="variant-label">Kích thước (Size): <span id="selectedSizeText">12</span></p>
                <div class="size-picker" id="sizePicker">
                  <button class="size-btn" data-size="10">10</button>
                  <button class="size-btn" data-size="11">11</button>
                  <button class="size-btn active" data-size="12">12</button>
                  <button class="size-btn" data-size="13">13</button>
                  <button class="size-btn" data-size="14">14</button>
                  <button class="size-btn" data-size="15">15</button>
                </div>
              </div>
            </div>

            <!-- Tăng giảm số lượng và Hành động -->
            <div class="purchase-actions">
              <div class="qty-box">
                <button class="qty-btn" id="qtyMinusBtn"><i class="fa fa-minus fa-xs"></i></button>
                <input type="text" class="qty-input" id="detailQtyInput" value="1" readonly />
                <button class="qty-btn" id="qtyPlusBtn"><i class="fa fa-plus fa-xs"></i></button>
              </div>
              <button class="btn-add-to-cart" id="btnAddToCart">Thêm Vào Giỏ</button>
              <button class="btn-buy-now" id="btnBuyNow">Mua Ngay</button>
            </div>

            <!-- Cam kết mua hàng -->
            <div class="trust-badges">
              <div class="trust-badge-card">
                <i class="fa fa-shield-alt"></i>
                <div>
                  <h5>100% Chính Hãng</h5>
                  <p>Cam kết chất lượng đạt chuẩn GIA/PNJ</p>
                </div>
              </div>
              <div class="trust-badge-card">
                <i class="fa fa-shipping-fast"></i>
                <div>
                  <h5>Giao Nhanh Miễn Phí</h5>
                  <p>Miễn phí vận chuyển toàn quốc</p>
                </div>
              </div>
              <div class="trust-badge-card">
                <i class="fa fa-undo"></i>
                <div>
                  <h5>Đổi Trả Dễ Dàng</h5>
                  <p>Hỗ trợ đổi trả trong vòng 7 ngày</p>
                </div>
              </div>
              <div class="trust-badge-card">
                <i class="fa fa-gem"></i>
                <div>
                  <h5>Bảo Hành Dài Hạn</h5>
                  <p>Bảo hành đá và đánh bóng trọn đời</p>
                </div>
              </div>
            </div>

          </div>
          
        </div>
      </div>
    `;

    // 4. KÍCH HOẠT TABS VÀ CÁC THÀNH PHẦN KHÁC
    tabsSection.style.display = "block";
    document.getElementById("tabDescContent").innerHTML = `
      <strong>${product.name}</strong> đại diện cho đỉnh cao nghệ thuật chế tác kim hoàn từ thương hiệu Lumia. 
      Lấy cảm hứng từ nét đẹp quý phái vĩnh cửu, mỗi chi tiết nhỏ trên sản phẩm đều được các nghệ nhân lành nghề mài dũa hoàn toàn thủ công trong hàng chục giờ đồng hồ. 
      <br/><br/>
      Sự kết hợp hoàn hảo giữa chất liệu chuẩn tuổi và những viên đá chủ được tuyển chọn kỹ lưỡng mang lại phản xạ ánh sáng rực rỡ từ mọi góc nhìn. 
      Đây không chỉ là món đồ trang sức khẳng định đẳng cấp, phong cách cá nhân sang trọng của người sở hữu, mà còn là kỷ vật giá trị trường tồn để lưu giữ trọn vẹn những ký ức ngọt ngào nhất trong cuộc đời.
    `;
    
    // Cập nhật thông số đá/chất liệu phù hợp dữ liệu sản phẩm
    const isGold = product.material.includes("vang-18k") || product.material.includes("vang-10k");
    const isDiamond = product.material.includes("kim-cuong");
    const isPearl = product.material.includes("ngoc-trai");
    const isSapphire = product.name.toLowerCase().includes("sapphire") || product.name.toLowerCase().includes("saphia");
    
    document.getElementById("specMaterial").textContent = isGold ? "Vàng 18K Luxury (Đúng tuổi vàng)" : "Bạc Ý Cao Cấp S925 phủ Bạch Kim";
    
    let stoneText = "Đá CZ Thượng Hạng lấp lánh";
    if (isDiamond) stoneText = "Kim Cương Tự Nhiên (Chứng nhận GIA cao cấp)";
    else if (isPearl) stoneText = "Ngọc Trai Akoya thiên nhiên cao cấp";
    else if (isSapphire) stoneText = "Đá Sapphire xanh hoàng gia quý phái";
    document.getElementById("specStone").textContent = stoneText;

    document.getElementById("specCertificate").textContent = isDiamond 
      ? "Chứng nhận Kim Cương GIA quốc tế đính kèm" 
      : "Giấy kiểm định tuổi vàng & chất lượng đá quý của PNJ";

    // 5. CÁC SỰ KIỆN TƯƠNG TÁC GIAO DIỆN CHI TIẾT
    const mainImg = document.getElementById("mainProductImg");
    const zoomContainer = document.getElementById("zoomContainer");

    // Click đổi ảnh qua thumbnails
    const thumbCards = document.querySelectorAll(".thumb-card");
    thumbCards.forEach(card => {
      card.addEventListener("click", () => {
        thumbCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        
        const newSrc = card.querySelector("img").src;
        mainImg.src = newSrc;
      });
    });





    // Chọn kích thước
    const sizePicker = document.getElementById("sizePicker");
    const selectedSizeText = document.getElementById("selectedSizeText");
    const sizeBtns = sizePicker.querySelectorAll(".size-btn");

    sizeBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        sizeBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedSizeText.textContent = btn.dataset.size;
      });
    });

    // Bộ tăng giảm số lượng
    const qtyInput = document.getElementById("detailQtyInput");
    const minusBtn = document.getElementById("qtyMinusBtn");
    const plusBtn = document.getElementById("qtyPlusBtn");

    minusBtn.addEventListener("click", () => {
      let val = parseInt(qtyInput.value);
      if (val > 1) qtyInput.value = val - 1;
    });

    plusBtn.addEventListener("click", () => {
      let val = parseInt(qtyInput.value);
      qtyInput.value = val + 1;
    });

    // Sự kiện Thêm Vào Giỏ Hàng
    const addCartBtn = document.getElementById("btnAddToCart");
    addCartBtn.addEventListener("click", () => {
      const sizeVal = selectedSizeText.textContent;
      const qtyVal = parseInt(qtyInput.value);
 
      const cartItem = {
        id: `product-${product.id}-${sizeVal}`,
        name: `${product.name} (Size ${sizeVal})`,
        price: product.price,
        image: product.image,
        qty: qtyVal
      };

      if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
        window.LumiaCart.add(cartItem);
        if (typeof window.LumiaCart.open === "function") {
          window.LumiaCart.open();
        }
      } else if (typeof showToast === "function") {
        showToast(`✓ Đã thêm ${qtyVal} sản phẩm vào giỏ hàng!`);
      }
    });

    // Sự kiện Mua Ngay (Thêm vào giỏ và chuyển đến Đặt hàng)
    const buyNowBtn = document.getElementById("btnBuyNow");
    buyNowBtn.addEventListener("click", () => {
      const sizeVal = selectedSizeText.textContent;
      const qtyVal = parseInt(qtyInput.value);
 
      const cartItem = {
        id: `product-${product.id}-${sizeVal}`,
        name: `${product.name} (Size ${sizeVal})`,
        price: product.price,
        image: product.image,
        qty: qtyVal
      };

      if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
        window.LumiaCart.add(cartItem);
      }
      
      // Chuyển hướng ngay tới trang dathang.html
      window.location.href = "dathang.html";
    });

    // 6. XỬ LÝ TABS THÔNG TIN CHI TIẾT
    const tabBtns = document.querySelectorAll(".tab-nav-btn");
    const tabPanes = document.querySelectorAll(".tab-pane");

    tabBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        tabPanes.forEach(p => p.classList.remove("active"));

        btn.classList.add("active");
        const tabId = btn.dataset.tab;
        document.getElementById(tabId).classList.add("active");
      });
    });

    // 7. RENDER SẢN PHẨM LIÊN QUAN (RELATED PRODUCTS)
    const relatedGrid = document.getElementById("relatedGrid");
    const relatedProducts = products.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 4);

    if (relatedProducts.length > 0) {
      relatedSection.style.display = "block";
      relatedGrid.innerHTML = "";

      relatedProducts.forEach(rp => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.dataset.id = rp.id;

        let rpBadgeHTML = "";
        if (rp.badge === "new") rpBadgeHTML = `<span class="badge-new">Mới</span>`;
        else if (rp.badge === "sale" && rp.oldPrice) {
          const pct = Math.round((1 - rp.price / rp.oldPrice) * 100);
          rpBadgeHTML = `<span class="badge-sale">-${pct}%</span>`;
        }

        const rpPriceHTML = rp.oldPrice
          ? `<span class="price-new">${formatVNDDetail(rp.price)}</span><span class="price-old">${formatVNDDetail(rp.oldPrice)}</span>`
          : `<span class="price-new">${formatVNDDetail(rp.price)}</span>`;

        card.innerHTML = `
          <div class="product-img-wrap">
            <img src="${rp.image}" alt="${rp.name}" loading="lazy" />
            ${rpBadgeHTML}
            <div class="product-actions">
              <button title="Yêu thích"><i class="fa fa-heart"></i></button>
              <button title="Thêm vào giỏ" data-action="cart"><i class="fa fa-shopping-bag"></i></button>
            </div>
          </div>
          <div class="product-info">
            <span class="product-cat">${catLabel}</span>
            <h4>${rp.name}</h4>
            <div class="stars">${renderStarsDetail(rp.rating)} <span>(${rp.reviews})</span></div>
            <div class="product-price">${rpPriceHTML}</div>
          </div>
        `;

        // Sự kiện click thêm nhanh giỏ hàng cho sản phẩm liên quan
        const rpAddCart = card.querySelector('[data-action="cart"]');
        rpAddCart.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();

          if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
            window.LumiaCart.add({
              id: `product-${rp.id}`,
              name: rp.name,
              price: rp.price,
              image: rp.image,
              qty: 1
            });
            window.LumiaCart.open();
          }
        });

        relatedGrid.appendChild(card);
      });
    }
  });
}

/* ══════════════════════════════════════════
   21. TRANG LIÊN HỆ — TƯƠNG TÁC FORM & FAQ ACCORDION
   ══════════════════════════════════════════ */
(function initContactPage() {
  const setupContactPage = () => {
    // 1. FAQ Accordion
    const faqQuestions = document.querySelectorAll(".faq-question");
    
    faqQuestions.forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const collapse = item.querySelector(".faq-answer-collapse");
        const isActive = item.classList.contains("active");
        
        // Đóng tất cả các câu hỏi khác (Accordion Behavior)
        document.querySelectorAll(".faq-item").forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
            otherItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
            otherItem.querySelector(".faq-answer-collapse").style.maxHeight = null;
          }
        });
        
        // Bật/tắt câu hỏi hiện tại
        if (isActive) {
          item.classList.remove("active");
          btn.setAttribute("aria-expanded", "false");
          collapse.style.maxHeight = null;
        } else {
          item.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
          collapse.style.maxHeight = collapse.scrollHeight + "px";
        }
      });
    });
    
    // 2. Form Validation & Submission
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;
    
    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const phoneInput = document.getElementById("contactPhone");
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");
    
    // Helper để hiển thị lỗi
    const showError = (input, errorId, show) => {
      const errorDiv = document.getElementById(errorId);
      if (show) {
        input.classList.add("is-invalid");
        if (errorDiv) errorDiv.style.display = "block";
      } else {
        input.classList.remove("is-invalid");
        if (errorDiv) errorDiv.style.display = "none";
      }
    };
    
    // Ràng buộc sự kiện input để xóa lỗi khi gõ
    const inputs = [nameInput, emailInput, phoneInput, subjectInput, messageInput];
    inputs.forEach(input => {
      if (input) {
        input.addEventListener("input", () => {
          const errorId = input.id.replace("contact", "").toLowerCase() + "Error";
          showError(input, errorId, false);
        });
      }
    });
    
    // Đăng ký sự kiện submit
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;
      
      // Validate tên
      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        showError(nameInput, "nameError", true);
        isValid = false;
      } else {
        showError(nameInput, "nameError", false);
      }
      
      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, "emailError", true);
        isValid = false;
      } else {
        showError(emailInput, "emailError", false);
      }
      
      // Validate điện thoại (SĐT Việt Nam 10 số bắt đầu bằng 0)
      const phoneRegex = /^0\d{9}$/;
      if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
        showError(phoneInput, "phoneError", true);
        isValid = false;
      } else {
        showError(phoneInput, "phoneError", false);
      }
      
      // Validate chủ đề
      if (!subjectInput.value.trim()) {
        showError(subjectInput, "subjectError", true);
        isValid = false;
      } else {
        showError(subjectInput, "subjectError", false);
      }
      
      // Validate nội dung (tối thiểu 10 ký tự)
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        showError(messageInput, "messageError", true);
        isValid = false;
      } else {
        showError(messageInput, "messageError", false);
      }
      
      // Nếu tất cả hợp lệ, hiển thị Modal báo thành công
      if (isValid) {
        const modalOverlay = document.getElementById("contactModalOverlay");
        const modalName = document.getElementById("contactModalName");
        const modalEmail = document.getElementById("contactModalEmail");
        
        if (modalOverlay) {
          if (modalName) modalName.textContent = nameInput.value.trim();
          if (modalEmail) modalEmail.textContent = emailInput.value.trim();
          
          modalOverlay.classList.add("active");
        }
        
        // Reset form
        contactForm.reset();
      }
    });
    
    // Đóng Modal liên hệ
    const modalOverlay = document.getElementById("contactModalOverlay");
    if (modalOverlay) {
      const closeBtn = document.getElementById("contactModalClose");
      const closeBtn2 = document.getElementById("contactModalCloseBtn");
      
      const closeModal = () => {
        modalOverlay.classList.remove("active");
      };
      
      if (closeBtn) closeBtn.addEventListener("click", closeModal);
      if (closeBtn2) closeBtn2.addEventListener("click", closeModal);
      
      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) closeModal();
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupContactPage);
  } else {
    setupContactPage();
  }

  // 10. Điều khiển Modals Chính Sách & Size Nhẫn ở Footer
  window.openLumiaModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  };

  window.closeLumiaModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  };

  // Đóng modal khi click ra ngoài backdrop
  document.addEventListener("click", function(e) {
    if (e.target.classList.contains("lumia-modal-backdrop")) {
      closeLumiaModal(e.target.id);
    }
  });
})();

