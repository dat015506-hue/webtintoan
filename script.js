 // ===== HIỂN THỊ MENU ĐƯỢC CHỌN =====
function showSection(id){

// lấy tất cả các section
let sections = document.querySelectorAll(".section");

// ẩn tất cả section
sections.forEach(function(sec){
sec.style.display = "none";
});

// hiện section được chọn
document.getElementById(id).style.display = "block";

}


// ===== PHÉP CỘNG =====
function cong(){

// lấy giá trị a và b
let a = Number(document.getElementById("a").value);
let b = Number(document.getElementById("b").value);

// tính kết quả
let kq = a + b;

// hiển thị kết quả
document.getElementById("ketqua").innerText = kq;

}


// ===== PHÉP TRỪ =====
function tru(){

let a = Number(document.getElementById("a").value);
let b = Number(document.getElementById("b").value);

let kq = a - b;

document.getElementById("ketqua").innerText = kq;

}


// ===== PHÉP NHÂN =====
function nhan(){

let a = Number(document.getElementById("a").value);
let b = Number(document.getElementById("b").value);

let kq = a * b;

document.getElementById("ketqua").innerText = kq;

}


// ===== PHÉP CHIA =====
function chia(){

let a = Number(document.getElementById("a").value);
let b = Number(document.getElementById("b").value);

// kiểm tra chia cho 0
if(b == 0){
document.getElementById("ketqua").innerText = "Không thể chia cho 0";
return;
}

let kq = a / b;

document.getElementById("ketqua").innerText = kq;
}
// ===== HÌNH VUÔNG =====
function tinhVuong(){

let a = document.getElementById("canhvuong").value;

// diện tích
let S = a * a;

// chu vi
let P = 4 * a;

document.getElementById("ketquaVuong").innerText =
"Diện tích = " + S + " | Chu vi = " + P;

}
// ===== HÌNH VUÔNG =====
function tinhVuong(){

let a = document.getElementById("canhvuong").value;

// diện tích
let S = a * a;

// chu vi
let P = 4 * a;

document.getElementById("ketquaVuong").innerText =
"Diện tích = " + S + " | Chu vi = " + P;

}


// ===== HÌNH CHỮ NHẬT =====
function tinhHCN(){

let dai = Number(document.getElementById("dai").value);

let rong = Number(document.getElementById("rong").value);

// diện tích
let S = dai * rong;

// chu vi
let P = 2 * (dai + rong);

document.getElementById("ketquaHCN").innerText =
"Diện tích = " + S + " | Chu vi = " + P;

}


// ===== TAM GIÁC =====
function tinhTamGiac(){

let day = Number(document.getElementById("day").value);

let cao = Number(document.getElementById("cao").value);

let a = Number (document.getElementById("canh1").value);

let b = Number(document.getElementById("canh2").value);

let c = Number(document.getElementById("canh3").value);

// diện tích
let S = (day * cao) / 2;

// chu vi
let P = Number(a) + Number(b) + Number(c);

document.getElementById("ketquaTG").innerText =
"Diện tích = " + S + " | Chu vi = " + P;

}


// ===== HÌNH THOI =====
function tinhThoi(){

let a = Number(document.getElementById("canhthoi").value);

let d1 = Number(document.getElementById("d1").value);

let d2 = Number(document.getElementById("d2").value);

// diện tích
let S = (d1 * d2) / 2;

// chu vi
let P = 4 * a;

document.getElementById("ketquaThoi").innerText =
"Diện tích = " + S + " | Chu vi = " + P;

}
//giai thừa 
function giaiThua(x){
    let kq=1;
    for(let i=1 ; i<=x ; i++){
        kq=kq*i;
    }
    return kq;
}
// chỉnh hợp 
function tinhChinhHop(){
    let n= Number(document.getElementById("nA").value);
    let k= Number (document.getElementById("kA").value);
    let A = giaiThua(n)/giaiThua(n-k);
    document.getElementById("ketquaA").innerText=A;
}

// ===== TỔ HỢP =====
function tinhToHop(){

let n = Number(document.getElementById("nC").value);
let k = Number(document.getElementById("kC").value);

let C = giaiThua(n) / (giaiThua(k) * giaiThua(n-k));

document.getElementById("ketquaC").innerText = C;

}


// ===== XÁC SUẤT =====
function tinhXacSuat(){

let m = Number(document.getElementById("m").value);
let n = Number(document.getElementById("n").value);

let P = m / n;

document.getElementById("ketquaXS").innerText = P;

}
// ===== BẬC 1 =====
function giaiBac1(){

let a = Number(document.getElementById("a1").value);
let b = Number(document.getElementById("b1").value);

// kiểm tra a
if(a == 0){

if(b == 0){
document.getElementById("kq1").innerText = "Vô số nghiệm";
}
else{
document.getElementById("kq1").innerText = "Vô nghiệm";
}

return;
}

// công thức nghiệm
let x = -b / a;

document.getElementById("kq1").innerText = "x = " + x;

}



// ===== BẬC 2 =====
function giaiBac2(){

let a = Number(document.getElementById("a2").value);
let b = Number(document.getElementById("b2").value);
let c = Number(document.getElementById("c2").value);

// nếu a = 0 → bậc 1
if(a == 0){

if(b == 0){
document.getElementById("kq2").innerText = "Vô nghiệm";
return;
}

let x = -c / b;
document.getElementById("kq2").innerText = "x = " + x;

return;
}

let delta = b*b - 4*a*c;

if(delta < 0){
document.getElementById("kq2").innerText = "Phương trình vô nghiệm";
}

else if(delta == 0){

let x = -b / (2*a);

document.getElementById("kq2").innerText = "Nghiệm kép x = " + x;

}

else{

let x1 = (-b + Math.sqrt(delta)) / (2*a);
let x2 = (-b - Math.sqrt(delta)) / (2*a);

document.getElementById("kq2").innerText =
"x1 = " + x1 + " , x2 = " + x2;

}

}



// ===== BẬC 3 =====
function giaiBac3(){

let a = Number(document.getElementById("a3").value);
let b = Number(document.getElementById("b3").value);
let c = Number(document.getElementById("c3").value);
let d = Number(document.getElementById("d3").value);

// nếu a = 0 → bậc 2
if(a == 0){

let delta = b*b - 4*b*c;

if(delta < 0){
document.getElementById("kq3").innerText = "Vô nghiệm";
}

else if(delta == 0){
let x = -c / (2*b);
document.getElementById("kq3").innerText = "x = " + x;
}

else{
let x1 = (-c + Math.sqrt(delta)) / (2*b);
let x2 = (-c - Math.sqrt(delta)) / (2*b);

document.getElementById("kq3").innerText =
"x1 = " + x1 + " , x2 = " + x2;
}

return;
}

let nghiem = [];

// tìm nghiệm từ -100 đến 100
for(let x = -100; x <= 100; x++){

let y = a*x*x*x + b*x*x + c*x + d;

// tránh lỗi số thực
if(Math.abs(y) < 0.0001){
nghiem.push(x);
}

}

if(nghiem.length > 0){

document.getElementById("kq3").innerText =
"Nghiệm: " + nghiem.join(", ");

}

else{

document.getElementById("kq3").innerText =
"Không tìm thấy nghiệm nguyên";

}

}

ctx.stroke();

function doiBac(){

let bac = document.getElementById("bac").value;

document.getElementById("c").style.display = "inline";
document.getElementById("d").style.display = "inline";

if(bac == 1){
document.getElementById("c").style.display = "none";
document.getElementById("d").style.display = "none";
}

if(bac == 2){
document.getElementById("d").style.display = "none";
}

}
// ===== PHƯƠNG TRÌNH BẬC 2 =====
function giaiPT(){

let a = Number(document.getElementById("a").value)
let b = Number(document.getElementById("b").value)
let c = Number(document.getElementById("c").value)
let d = Number(document.getElementById("d").value)

// chuyển về dạng = 0
let C = c - d

let delta = b*b - 4*a*C

if(delta < 0){
document.getElementById("kq").innerText = "Vô nghiệm"
}

else if(delta == 0){
let x = -b/(2*a)
document.getElementById("kq").innerText = "x = " + x
}

else{
let x1 = (-b + Math.sqrt(delta))/(2*a)
let x2 = (-b - Math.sqrt(delta))/(2*a)

document.getElementById("kq").innerText =
"x1 = " + x1 + " | x2 = " + x2
}

}
// ===== HỆ PHƯƠNG TRÌNH =====
function giaiHe(){

let a1 = Number(document.getElementById("a1").value)
let b1 = Number(document.getElementById("b1").value)
let c1 = Number(document.getElementById("c1").value)

let a2 = Number(document.getElementById("a2").value)
let b2 = Number(document.getElementById("b2").value)
let c2 = Number(document.getElementById("c2").value)

let D = a1*b2 - a2*b1
let Dx = c1*b2 - c2*b1
let Dy = a1*c2 - a2*c1

if(D == 0){
document.getElementById("kqHe").innerText = "Hệ vô nghiệm hoặc vô số nghiệm"
}

else{
let x = Dx/D
let y = Dy/D

document.getElementById("kqHe").innerText =
"x = " + x + " | y = " + y
}

}



// ===== BẤT PHƯƠNG TRÌNH =====
function giaiBPT(){

let a = Number(document.getElementById("ba").value)
let b = Number(document.getElementById("bb").value)

let x = -b/a

if(a > 0){
document.getElementById("kqBPT").innerText = "x > " + x
}
else{
document.getElementById("kqBPT").innerText = "x < " + x
}

}



// ===== ĐẠO HÀM =====
function daoHam(){

let a = Number(document.getElementById("da").value)
let b = Number(document.getElementById("db").value)

let A = 2*a
let B = b

document.getElementById("kqDH").innerText =
"y' = " + A + "x + " + B
}



// ===== TÍCH PHÂN =====
function tichPhan(){

let a = Number(document.getElementById("ta").value)
let b = Number(document.getElementById("tb").value)

let A = a/2
let B = b

document.getElementById("kqTP").innerText =
"∫ = " + A + "x² + " + B + "x + C"
}





