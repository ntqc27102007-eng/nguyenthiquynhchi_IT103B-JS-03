let password="";
password= prompt("Mời nhập mật khẩu"); // mk đúng admin123
let count=0;
let flag =true;
while (password!="admin123"){
  if (count == 2){
    console.log("Nhập quá số lần");
    break;
  }
    count++;
    password= prompt(`mật khẩu chưa đúng nhập lại : ${3 - count} lần`);
}
// nếu đn đúng thì cho chọn chức năng
// sai thì hiển thị thông báo
if (flag){
    let sum=0;
    console.log("chào admin cho chọn chức năng");
    let number_book= + prompt"Bạn muốn nhập baon nhiêu cuốn sách"
    for (let i = 0; i < number_book; i++) {
        let price_book= +prompt(`Nhaapj giá tiền quyển sách thứ ${i+1}`);
        if(price_book <= 0){
            continue;
        }
        sum += price_book;

    }
}else {
    console.log("Đăng nhập quá số lần");

}