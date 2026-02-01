let totalCount = 0;
let seriousCount = 0;
let mediumCount = 0;
let lightCount = 0;
let improveCount = 0;
let positiveCount = 0;
while (true) {
  let hasFeedback = prompt(
    "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)",
  ).toLowerCase();
  if (hasFeedback === "không") {
    break;
  }
  if (hasFeedback !== "có") {
    console.log("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }
  let readerName = prompt("Nhập tên bạn đọc:");
  while (!readerName || readerName.trim() === "") {
    readerName = prompt("Tên bạn đọc không được để trống. Nhập lại:");
  }
  let readerCode = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");
  let type = Number(
    prompt(`Nhập loại phản hồi:
        1 = Khiếu nại
        2 = Đề xuất cải thiện
        3 = Phản hồi tích cực`),
  );
  let level = 0;
  if (type === 1) {
    level = Number(
      prompt(`Nhập mức độ nghiêm trọng:
            1 = Nhẹ 
            2 = Trung bình
            3 = Nghiêm trọng`),
    );
  }
  let content = prompt("Nhập nội dung ngắn gọn:");
  totalCount++;
  if (type === 1 && level === 3) {
    seriousCount++;
    console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
  } else if (type === 1 && level === 2) {
    mediumCount++;
    console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
  } else if (type === 1 && level === 1) {
    lightCount++;
    console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
  } else if (type === 2) {
    improveCount++;
    console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
  } else if (type === 3) {
    positiveCount++;
    console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
  } else {
    console.log("→ Dữ liệu không hợp lệ");
  }
}
console.log("Tổng số phản hồi/khiếu nại đã xử lý:", totalCount);
console.log("Số khiếu nại nghiêm trọng (mức 3):", seriousCount);
console.log("Số khiếu nại trung bình (mức 2):", mediumCount);
console.log("Số khiếu nại nhẹ (mức 1):", lightCount);
console.log("Số đề xuất cải thiện:", improveCount);
console.log("Số phản hồi tích cực:", positiveCount);
