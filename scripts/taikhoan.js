/**
 * Lumia — Lập trình điều khiển trang Thông Tin Cá Nhân & Lịch Sử Mua Hàng
 */
"use strict";

(function initProfilePage() {
  // 1. Kiểm tra trạng thái đăng nhập
  const user = JSON.parse(localStorage.getItem("lumia_user"));
  if (!user) {
    if (typeof showToast === "function") {
      showToast("✗ Quý khách vui lòng đăng nhập để truy cập tài khoản!");
    }
    setTimeout(() => {
      window.location.href = "dangky.html";
    }, 1500);
    return;
  }

  // 2. Định nghĩa hàm chuyển đổi tab (panel)
  window.switchActiveTab = function(tabName) {
    // Ẩn tất cả các panels
    document.querySelectorAll(".profile-content-panel").forEach(panel => {
      panel.classList.remove("active");
    });
    
    // Hiển thị panel được chọn
    const activePanel = document.getElementById("panel-" + tabName);
    if (activePanel) {
      activePanel.classList.add("active");
    }

    // Cập nhật trạng thái active trên sidebar menu
    document.querySelectorAll(".profile-menu-item").forEach(item => {
      item.classList.remove("active");
      if (item.dataset.target === tabName) {
        item.classList.add("active");
      }
    });

    // Cuộn nhẹ lên đầu nội dung
    const contentOffset = document.querySelector(".profile-content")?.offsetTop || 0;
    if (contentOffset > 0) {
      window.scrollTo({ top: contentOffset - 80, behavior: "smooth" });
    }
  };

  // Gắn sự kiện click cho menu sidebar
  document.querySelectorAll(".profile-menu-item").forEach(item => {
    item.addEventListener("click", function(e) {
      e.preventDefault();
      const target = this.dataset.target;
      if (target) {
        switchActiveTab(target);
      }
    });
  });

  // 3. Render thông tin cá nhân
  function renderUserProfile() {
    const u = JSON.parse(localStorage.getItem("lumia_user")) || user;
    
    // Tên hiển thị avatar (lấy chữ cái đầu tiên của tên)
    const nameParts = u.fullname.split(" ");
    const firstName = nameParts[nameParts.length - 1];
    const initial = firstName ? firstName.charAt(0).toUpperCase() : "U";
    
    const avatarEl = document.getElementById("profileAvatar");
    if (avatarEl) avatarEl.textContent = initial;

    // Các phần tử thông tin khác
    const sidebarName = document.getElementById("sidebarUserName");
    const sidebarEmail = document.getElementById("sidebarUserEmail");
    const cardHolder = document.getElementById("cardHolderName");
    const cardTier = document.getElementById("cardTier");
    const cardPoints = document.getElementById("cardPoints");
    const statTotalOrders = document.getElementById("statTotalOrders");
    const statTotalSpent = document.getElementById("statTotalSpent");
    const statMemberTier = document.getElementById("statMemberTier");
    
    const viewFullname = document.getElementById("viewFullname");
    const viewEmail = document.getElementById("viewEmail");
    const viewPhone = document.getElementById("viewPhone");
    const viewDob = document.getElementById("viewDob");
    const viewAddress = document.getElementById("viewAddress");

    if (sidebarName) sidebarName.textContent = u.fullname;
    if (sidebarEmail) sidebarEmail.textContent = u.email;
    if (cardHolder) cardHolder.textContent = u.fullname.toUpperCase();
    
    // Hạng hội viên & Điểm tích lũy
    const points = u.points || 0;
    let tierName = "Hội Viên Mới";
    let progressText = "";
    let progressPercent = 0;

    if (points >= 20000) {
      tierName = "Hội Viên Kim Cương";
      progressText = "Đạt cấp độ tối đa";
      progressPercent = 100;
    } else if (points >= 10000) {
      tierName = "Hội Viên Bạch Kim";
      progressText = points + " / 20000";
      progressPercent = (points / 20000) * 100;
    } else if (points >= 5000) {
      tierName = "Hội Viên Vàng";
      progressText = points + " / 10000";
      progressPercent = (points / 10000) * 100;
    } else {
      tierName = "Hội Viên Mới";
      progressText = points + " / 5000";
      progressPercent = (points / 5000) * 100;
    }

    if (cardTier) cardTier.textContent = tierName;
    if (statMemberTier) statMemberTier.textContent = tierName;
    if (cardPoints) cardPoints.textContent = points.toLocaleString("vi-VN") + " điểm";
    
    // Thanh tiến trình
    const progressBar = document.getElementById("cardProgressBar");
    const progressTextEl = document.getElementById("cardProgressText");
    if (progressBar) progressBar.style.width = progressPercent + "%";
    if (progressTextEl) progressTextEl.textContent = progressText;

    // View profile panel
    if (viewFullname) viewFullname.textContent = u.fullname;
    if (viewEmail) viewEmail.textContent = u.email;
    if (viewPhone) viewPhone.textContent = u.phone || "Chưa cập nhật";
    
    // Định dạng ngày sinh dd/mm/yyyy
    let dobFormatted = "Chưa cập nhật";
    if (u.dob) {
      const parts = u.dob.split("-");
      if (parts.length === 3) {
        dobFormatted = `${parts[2]}/${parts[1]}/${parts[0]}`;
      } else {
        dobFormatted = u.dob;
      }
    }
    if (viewDob) viewDob.textContent = dobFormatted;
    if (viewAddress) viewAddress.textContent = u.address || "Chưa cập nhật";

    // Điền dữ liệu vào form sửa đổi
    const editFullname = document.getElementById("edit-fullname");
    const editPhone = document.getElementById("edit-phone");
    const editEmail = document.getElementById("edit-email");
    const editDob = document.getElementById("edit-dob");
    const editAddress = document.getElementById("edit-address");

    if (editFullname) editFullname.value = u.fullname;
    if (editPhone) editPhone.value = u.phone || "";
    if (editEmail) editEmail.value = u.email;
    if (editDob) editDob.value = u.dob || "";
    if (editAddress) editAddress.value = u.address || "";
  }

  // 4. Lưu thông tin người dùng chỉnh sửa
  window.saveUserProfile = function(event) {
    event.preventDefault();
    const u = JSON.parse(localStorage.getItem("lumia_user")) || user;

    const fullname = document.getElementById("edit-fullname").value.trim();
    const phone = document.getElementById("edit-phone").value.trim();
    const dob = document.getElementById("edit-dob").value;
    const address = document.getElementById("edit-address").value.trim();

    if (!fullname) {
      if (typeof showToast === "function") showToast("✗ Vui lòng điền họ tên!");
      return;
    }
    if (!phone) {
      if (typeof showToast === "function") showToast("✗ Vui lòng điền số điện thoại!");
      return;
    }

    u.fullname = fullname;
    u.phone = phone;
    u.dob = dob;
    u.address = address;

    localStorage.setItem("lumia_user", JSON.stringify(u));
    if (typeof showToast === "function") {
      showToast("✓ Cập nhật thông tin thành công!");
    }

    renderUserProfile();
    switchActiveTab("overview");
  };

  // 5. Quản lý lịch sử đơn hàng
  function loadAndRenderOrders() {
    let orders = JSON.parse(localStorage.getItem("Lumia_orders"));
    const u = JSON.parse(localStorage.getItem("lumia_user")) || user;

    // Nếu chưa có mảng đơn hàng nào trong localStorage
    if (!orders || !Array.isArray(orders)) {
      // Chỉ tạo đơn hàng mẫu nếu tài khoản hiện tại là tài khoản thử nghiệm "Nguyễn Lan"
      if (u && u.fullname === "Nguyễn Lan") {
        orders = [
          {
            id: "ORD-LM-8893",
            date: "18/06/2026 14:32",
            name: u.fullname,
            phone: u.phone || "0827 339 795",
            email: u.email,
            address: u.address || "123 Đồng Khởi, Quận 1, TP.HCM",
            items: [
              {
                name: "Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue",
                price: 24800000,
                qty: 1,
                image: "images/Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue.jpg"
              },
              {
                name: "Bông Tai Bạc S925 Đính Đá Bạch Kim Giọt Lệ",
                price: 7400000,
                qty: 1,
                image: "images/Bông Tai Bạc S925 Đính Đá Bạch Kim Giọt Lệ.jpg"
              }
            ],
            subtotal: 32200000,
            shipping: 0,
            discount: 0,
            service: 0,
            total: 32200000,
            status: "Đã giao hàng"
          },
          {
            id: "ORD-LM-7782",
            date: "02/05/2026 09:15",
            name: u.fullname,
            phone: u.phone || "0827 339 795",
            email: u.email,
            address: u.address || "123 Đồng Khởi, Quận 1, TP.HCM",
            items: [
              {
                name: "Vòng Tay Bạc S925 Phong Cách Pandora Charm Bướm",
                price: 3200000,
                qty: 1,
                image: "images/Vòng Tay Bạc S925 Phong Cách Pandora Charm Bướm.jpg"
              }
            ],
            subtotal: 3200000,
            shipping: 50000,
            discount: 320000, // Lumia10 coupon 10%
            service: 0,
            total: 2930000,
            status: "Đã giao hàng"
          }
        ];
        localStorage.setItem("Lumia_orders", JSON.stringify(orders));
      } else {
        orders = [];
        localStorage.setItem("Lumia_orders", JSON.stringify(orders));
      }
    }

    // Chỉ lấy đơn hàng của người dùng hiện tại (lọc theo email)
    const userOrders = orders.filter(o => o.email === u.email);

    // Cập nhật số liệu thống kê đơn hàng
    const totalOrdersEl = document.getElementById("statTotalOrders");
    const totalSpentEl = document.getElementById("statTotalSpent");
    if (totalOrdersEl) totalOrdersEl.textContent = userOrders.length;
    
    const totalSpent = userOrders.reduce((acc, o) => {
      // Chỉ tính các đơn hàng đã giao hoặc đang giao
      if (o.status !== "Đã hủy") {
        return acc + o.total;
      }
      return acc;
    }, 0);
    if (totalSpentEl) totalSpentEl.textContent = totalSpent.toLocaleString("vi-VN") + "₫";

    // Render danh sách đơn hàng ra HTML
    const container = document.getElementById("ordersListContainer");
    if (!container) return;

    if (userOrders.length === 0) {
      container.innerHTML = `
        <div class="empty-orders-state">
          <i class="fa fa-shopping-bag"></i>
          <h3>Không có đơn hàng nào</h3>
          <p>Quý khách chưa thực hiện bất kỳ giao dịch nào với Lumia.</p>
          <a href="sanpham.html" class="btn-gold" style="padding:10px 24px;text-decoration:none;display:inline-block;font-size:0.75rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;">Mua Sắm Ngay</a>
        </div>
      `;
      return;
    }

    container.innerHTML = userOrders.map(order => {
      let statusClass = "pending";
      if (order.status === "Đã giao hàng") statusClass = "delivered";
      if (order.status === "Đang giao" || order.status === "Đang vận chuyển") statusClass = "shipping";

      const itemsHtml = order.items.map(item => `
        <div class="order-item-row">
          <div class="order-item-thumb">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='images/logowebtrangsuc.png'">
          </div>
          <div class="order-item-name-info">
            <a href="#" class="order-item-name">${item.name}</a>
            <div class="order-item-meta">Số lượng: ${item.qty}</div>
          </div>
          <div class="order-item-price-sub">
            ${item.price.toLocaleString("vi-VN")}₫
          </div>
        </div>
      `).join("");

      return `
        <div class="order-card">
          <div class="order-card-header">
            <div class="order-meta-info">
              <div class="meta-block">
                <span class="meta-label">Mã đơn hàng</span>
                <span class="meta-value" style="color: var(--gold-dark);">${order.id}</span>
              </div>
              <div class="meta-block">
                <span class="meta-label">Ngày đặt</span>
                <span class="meta-value">${order.date}</span>
              </div>
              <div class="meta-block">
                <span class="meta-label">Tổng cộng</span>
                <span class="meta-value">${order.total.toLocaleString("vi-VN")}₫</span>
              </div>
            </div>
            <div class="order-status-wrapper">
              <span class="status-badge ${statusClass}">
                <i class="fa ${order.status === 'Đã giao hàng' ? 'fa-check' : 'fa-clock'}"></i> ${order.status}
              </span>
            </div>
          </div>
          <div class="order-card-body">
            <div class="order-items-wrapper">
              ${itemsHtml}
            </div>
          </div>
          <div class="order-card-footer">
            <button class="btn-profile-action view-detail" onclick="viewOrderDetail('${order.id}')">Xem chi tiết</button>
            <button class="btn-profile-action reorder" onclick="reorderItems(${JSON.stringify(order.items).replace(/"/g, '&quot;')})">Mua lại đơn này</button>
          </div>
        </div>
      `;
    }).join("");
  }

  // 6. Chức năng xem chi tiết đơn hàng (Modal thông báo chi tiết)
  window.viewOrderDetail = function(orderId) {
    const orders = JSON.parse(localStorage.getItem("Lumia_orders") || "[]");
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    let itemsDetailsHtml = order.items.map(item => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid #f0e8dc;">
        <span style="font-size:0.82rem; color:var(--dark); font-family:var(--ff-serif);">${item.name} <strong style="color:var(--gold-dark);">x${item.qty}</strong></span>
        <span style="font-size:0.82rem; font-weight:600;">${(item.price * item.qty).toLocaleString("vi-VN")}₫</span>
      </div>
    `).join("");

    const detailOverlay = document.createElement("div");
    detailOverlay.style.cssText = `
      position:fixed; top:0; left:0; width:100%; height:100%;
      background:rgba(0,0,0,0.6); display:flex; align-items:center; justify-content:center;
      z-index:9999; animation:fadeInProfile 0.25s ease;
    `;
    detailOverlay.innerHTML = `
      <div style="background:#fff; border:1px solid var(--border); border-radius:6px; max-width:500px; width:90%; overflow:hidden; box-shadow:var(--shadow);">
        <div style="background:linear-gradient(135deg,#1a1409,#2c1f0a); padding:20px 24px; color:#fff; display:flex; justify-content:space-between; align-items:center;">
          <h4 style="margin:0; font-family:var(--ff-serif); font-weight:300; letter-spacing:0.08em;">Chi Tiết Đơn Hàng ${order.id}</h4>
          <span id="closeDetailModal" style="cursor:pointer; font-size:18px;">✕</span>
        </div>
        <div style="padding:24px; max-height:75vh; overflow-y:auto; color:var(--text);">
          <div style="margin-bottom:20px; font-size:0.8rem; line-height:1.6;">
            <p><strong>Người nhận:</strong> ${order.name}</p>
            <p><strong>Số điện thoại:</strong> ${order.phone}</p>
            <p><strong>Địa chỉ:</strong> ${order.address}</p>
            <p><strong>Ngày đặt:</strong> ${order.date}</p>
            <p><strong>Trạng thái:</strong> <span style="font-weight:700; color:var(--gold-dark);">${order.status}</span></p>
          </div>
          
          <h5 style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--text-light); margin-bottom:10px; border-bottom:1.5px solid var(--border); padding-bottom:5px;">Sản Phẩm Đơn Hàng</h5>
          <div style="margin-bottom:20px;">
            ${itemsDetailsHtml}
          </div>

          <div style="font-size:0.82rem; line-height:1.8;">
            <div style="display:flex; justify-content:space-between;"><span>Tạm tính:</span><span>${order.subtotal.toLocaleString("vi-VN")}₫</span></div>
            <div style="display:flex; justify-content:space-between;"><span>Phí giao hàng:</span><span>${order.shipping === 0 ? 'Miễn phí' : order.shipping.toLocaleString("vi-VN") + '₫'}</span></div>
            ${order.discount > 0 ? `<div style="display:flex; justify-content:space-between; color:#c0392b;"><span>Mã giảm giá:</span><span>-${order.discount.toLocaleString("vi-VN")}₫</span></div>` : ''}
            ${order.service > 0 ? `<div style="display:flex; justify-content:space-between;"><span>Dịch vụ cộng thêm:</span><span>+${order.service.toLocaleString("vi-VN")}₫</span></div>` : ''}
            <div style="display:flex; justify-content:space-between; font-weight:700; font-size:1rem; border-top:1.5px double var(--border); padding-top:8px; margin-top:8px; color:var(--dark);">
              <span>Thành tiền:</span>
              <span style="color:var(--gold-dark);">${order.total.toLocaleString("vi-VN")}₫</span>
            </div>
          </div>
        </div>
        <div style="padding:15px 24px; background:#faf8f4; border-top:1px solid #f0e8dc; text-align:right;">
          <button class="btn-profile-action reorder" id="closeDetailModalBtn" style="padding:8px 24px;">Đóng lại</button>
        </div>
      </div>
    `;

    document.body.appendChild(detailOverlay);
    document.body.style.overflow = "hidden";

    const closeModal = () => {
      detailOverlay.remove();
      document.body.style.overflow = "";
    };

    detailOverlay.querySelector("#closeDetailModal").addEventListener("click", closeModal);
    detailOverlay.querySelector("#closeDetailModalBtn").addEventListener("click", closeModal);
    detailOverlay.addEventListener("click", (e) => {
      if (e.target === detailOverlay) closeModal();
    });
  };

  // 7. Chức năng mua lại toàn bộ sản phẩm trong đơn hàng
  window.reorderItems = function(items) {
    if (!items || !Array.isArray(items) || items.length === 0) return;
    if (typeof window.LumiaCart === "undefined") {
      if (typeof showToast === "function") showToast("✗ Hệ thống giỏ hàng chưa sẵn sàng, vui lòng thử lại sau!");
      return;
    }

    // Thêm từng sản phẩm vào giỏ
    items.forEach(item => {
      window.LumiaCart.add({
        name: item.name,
        price: item.price,
        image: item.image,
        qty: item.qty
      });
    });

    if (typeof showToast === "function") {
      showToast("✓ Đã thêm lại toàn bộ sản phẩm vào giỏ hàng!");
    }
    
    // Mở ngăn kéo giỏ hàng
    window.LumiaCart.open();
  };

  // Khởi động render trang cá nhân
  renderUserProfile();
  loadAndRenderOrders();
})();

