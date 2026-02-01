let request, userName, nameBook, soNgayMuon, soNgayGiaHan, sum;
let soLanTrue = 0,
  soLanFasle_1 = 0,
  soLanFasle_2 = 0;
while (true) {
  request = prompt(` Có yêu cầu ra hạn mới không? (có/không)`);
  if (request === "không") {
    break;
  } else {
    userName = prompt(` Tên bạn đọc:`);
    nameBook = prompt(` Tên sách:`);
    soNgayMuon = Number(prompt(` Số ngày đã mượn:`));
    soNgayGiaHan = Number(prompt(` Số ngày muốn gia hạn thêm:`));

    sum = soNgayMuon + soNgayGiaHan;
    if (soNgayMuon > 45) {
      console.log(` Không được gia hạn: Đã mượn quá lâu (>45 ngày)`);
      soLanFasle_1++;
    }
    if (sum > 60) {
      console.log(
        ` Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa`,
      );
      soLanFasle_2++;
    } else if (sum <= 30) {
      console.log(`Gia hạn thành công`);
      soLanTrue++;
    }
  }
}
console.log(` Số lần gia hạn thành công: ${soLanTrue}`);
let result = soLanFasle_1 + soLanFasle_2;
console.log(` Số lần gia hạn không thành công ${result}`);
