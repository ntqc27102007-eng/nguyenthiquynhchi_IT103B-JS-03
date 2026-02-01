let n = prompt(` Nhập vào đây số lượng sách được trả trong ngày`);

let userName, nameBook, date;

let count = 0,
  count1 = 0;
if (n > 0) {
  for (let i = 0; i < n; i++) {
    userName = prompt(`Nhập tên người trả`);

    nameBook = prompt(`Nhập tên sách`);

    while (true) {
      date = prompt(`Số ngày mượn`);
      if (date > 0) {
        break;
      } else {
        console.log(`Mời bạn nhập vào số dương`);
      }
    }
    if (date <= 14) {
      console.log(`Trả đúng hạn`);
    } else if (date <= 21) {
      console.log(`Trả muộn nhẹ + Phạt nhắc nhở`);
      count++;
    } else {
      console.log(`Quá hạn nghiêm trọng + Cần ghi biên bản phạt`);
      count1++;
    }
  }
} else {
}
let sum = count + count1;
console.log(` Tổng số lượng sách trả: ${n}`);
console.log(` Số lượng trả muộn hơn 15 ngày: ${sum}`);
