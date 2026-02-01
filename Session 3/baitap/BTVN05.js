let totalRequests = 0,
  successCount = 0,
  rejectCount = 0,
  pendingCount = 0;

while (true) {
  let hasRequest = prompt(
    "Có yêu cầu đặt mượn trước mới không? (có/không)",
  ).toLowerCase();
  if (hasRequest === "không") {
    break;
  }
  if (hasRequest !== "có") {
    console.log("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }
  let readerName = prompt("Nhập tên bạn đọc:");
  let bookCode = prompt("Nhập mã sách:");
  let bookName = prompt("Nhập tên sách:");
  let waitDays = Number(prompt("Nhập số ngày dự kiến chờ (<=45):"));
  let priority = Number(prompt("Nhập mức ưu tiên (0, 1, 2 hoặc 3):"));
  totalRequests++;

  if (waitDays > 45) {
    rejectCount++;
    console.log("Từ chối: Thời gian chờ quá lâu");
  } else if (priority == 3) {
    successCount++;
    console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
  } else if (priority == 2 && waitDays <= 30) {
    successCount++;
    console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
  } else if (priority == 1 && waitDays <= 21) {
    successCount++;
    console.log("Đặt trước thành công");
  } else {
    pendingCount++;
    console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
  }
}

console.log("Tổng số yêu cầu đã xử lý:", totalRequests);
console.log("Số yêu cầu đặt trước thành công:", successCount);
console.log("Số yêu cầu bị từ chối:", rejectCount);
console.log("Số yêu cầu chờ xét duyệt:", pendingCount);
