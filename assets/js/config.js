/* VJ·POS — cấu hình toàn app. File này nạp ĐẦU TIÊN, mọi file khác đọc qua window.VJ.

   API: URL Web App của Apps Script gắn với Google Spreadsheet dùng làm database.
        ĐỔI URL NÀY = TRỎ APP SANG MỘT SPREADSHEET KHÁC HOÀN TOÀN.
        Muốn dùng spreadsheet của riêng mình: làm theo docs/SETUP.md rồi dán URL mới vào đây.
        ⚠️ URL này trình duyệt tải về được nên coi như công khai — xem mục bảo mật ở SETUP.md.

   BUILD_VERSION: mỗi lần deploy nhớ bump, và sửa luôn ?v= trong index.html và pos.html để iPhone không dùng cache cũ. */
window.VJ = window.VJ || {};

VJ.config = {
  /* ⚠️ CHƯA CẤU HÌNH — dán URL Web App của spreadsheet RIÊNG của đơn vị này vào đây.
     Repo dựng từ template nên chỗ này vốn mang URL của spreadsheet demo. Để nguyên
     là đơn khách đặt rơi vào sheet của người khác, nên cố ý để rỗng cho gãy sớm.
     Bỏ trống thì: trang vẫn xem được (hiện banner "chưa kết nối được máy chủ",
     giá lấy từ products.js), nhưng bấm đặt hàng sẽ báo lỗi — không ghi nhầm đi đâu.
     Dựng spreadsheet mới: docs/SETUP.md, hoặc skill vjpos-sheet. */
  API: "",
  CARD_FEE_RATE: 0.03,
  BUILD_VERSION: "2026-02-24-modular",
  // Số lần thử lại khi mạng chập chờn (chỉ áp dụng cho GET — POST không retry để tránh ghi trùng đơn)
  GET_RETRIES: 2,
  REQUEST_TIMEOUT_MS: 30000
};
