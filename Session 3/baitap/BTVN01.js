let n = prompt(` Nhập vào số lượng mượn sách trong hôm nay`);

let count = 0;
let userName, nameBook;
Number(count);
if (n > 0) {
  for (let i = 0; i < n; i++) {
    userName = prompt(` Nhập tên người mượn`);

    nameBook = prompt(` Nhập tên sách`);

    let date = prompt(` Số ngày mượn`);
    if (date <= 14) {
      count++;
      console.log(` Mượn thành công`);
    } else {
      console.log(`Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)`);
    }
  }
} else {
  console.log(` Vui lòng nhập số dương`);
}

console.log(` Tổng số lượt mượn sách trong ngày là ${count}`);
