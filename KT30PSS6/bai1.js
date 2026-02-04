let nameStudents = "Quý, Nam, Lan, Hùng, Nam";

let students = nameStudents.split(",");
console.log("Mảng students:", students);


students.reverse();
console.log("Mảng sau khi đảo ngược:", students);

if (students.includes("Lan")) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}