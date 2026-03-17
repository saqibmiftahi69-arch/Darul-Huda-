let students = JSON.parse(localStorage.getItem("students")) || [];
let page = 1;

function show(id){

let sections = document.querySelectorAll(".section");

for(let i=0;i<sections.length;i++){
sections[i].style.display="none";
}

document.getElementById(id).style.display="block";

}

function save(){
localStorage.setItem("students",JSON.stringify(students));
}

function adminLogin(){

let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;

if(u=="admin" && p=="1234"){

show("admin");
updateDashboard();
showStudents();

}else{

alert("Wrong Login");

}

}

function addStudent(){

let name=document.getElementById("name").value;
let fee=document.getElementById("fee").value;

students.push({
name:name,
fee:fee,
paid:false,
att:0
});

save();
showStudents();
updateDashboard();

}

function pay(i){

students[i].paid=true;

save();
showStudents();
updateDashboard();

}

function present(i){

students[i].att++;

save();
showStudents();

}

function showStudents(){

let html="";

students.forEach((s,i)=>{

html+=`

<div class="card"><b>${s.name}</b><br>
Fees ₹${s.fee}<br>
Status: ${s.paid?"Paid":"Due"}<br>
Attendance: ${s.att}<br><br>

<button onclick="present(${i})">Present</button>
<button onclick="pay(${i})">Paid</button>

<a href="https://wa.me/?text=Fees reminder for ${s.name}">
<button>WhatsApp</button>
</a></div>
`;});

document.getElementById("studentList").innerHTML=html;
document.getElementById("adminStudentList").innerHTML=html;

}

function updateDashboard(){

let totalStudents=students.length;
let totalFees=0;

students.forEach(s=>{
if(s.paid) totalFees+=parseInt(s.fee);
});

document.getElementById("totalStudents").innerHTML=totalStudents;
document.getElementById("totalFees").innerHTML="₹"+totalFees;

}

function postAnnouncement(){

let t=document.getElementById("announce").value;

document.getElementById("announceBox").innerHTML+=t+"<br><br>";

document.getElementById("announce").value="";

}

function nextPage(){

if(page < 604){

page++;

document.getElementById("quran").src=
"https://quran.ksu.edu.sa/png_big/"+page+".png";

}

}

function prevPage(){

if(page>1){

page--;

document.getElementById("quran").src=
"https://quran.ksu.edu.sa/png_big/"+page+".png";

}

}

window.onload=function(){

show("home");
showStudents();
updateDashboard();

}