let namesString = "Quý, Nam, Lan, Hùng, Nam";
let students = namesString.split(", ");

console.log("Mảng students sau khi ép chuỗi ban đầu thành 1 mảng:", students);
console.log("Mảng sau khi đảo ngược:", [...students].reverse());
//phương thức reverse sẽ làm thay đổi mảng gốc
console.log("Mảng students sau khi in:", students);
if (students.includes("Lan")) {
  console.log("Tên Lan tồn tại trong mảng");
} else {
  console.log("Tên Lan không tồn tại trong mảng");
}
let indexNam = students.indexOf("Nam");
console.log("Vị trí đầu tiên của Nam:", indexNam);














let prices = [100, 200, 300, 400];
  console.log("Duyệt bằng for...of (giá trị):");
 for (let price of prices) {
  console.log(price);
}
console.log("Duyệt mảng bằng for...in (vị trí) ")
for(let price in prices){
    console.log(price)
}
