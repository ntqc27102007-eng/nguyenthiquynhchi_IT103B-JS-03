let request, idBook, nameBook, quantity, statusBook;

let x = 0,
  y = 0,
  b = 0;
while (true) {
  request = prompt(` Tiếp tục kiểm kê sách tiếp theo? (có/không)`);
  if (request === "không") {
    break;
  } else {
    do {
      idBook = prompt(` Nhập mã sách`);
      if (idBook) {
        x++;
      }
    } while (idBook == "");
    nameBook = prompt(` Nhập tên sách`);
    quantity = prompt(` Nhập số lượng đang có trong kho`);
    statusBook = prompt(` TÌnh trạng sách:
        1. Bình thường
        2. Mất
        `);
    if (statusBook == 2) {
      y++;
    } else if (statusBook == 1 && quantity == 0) {
      b++;
    } else if (statusBook == 1 && quantity >= 10) {
    }
  }
}
console.log(` Tổng số sách đã kiểu kê là ${x} cuốn`);
console.log(` Số sách mất ${y} cuốn`);
console.log(` Số sách hết hàng ${b} cuốn`);
