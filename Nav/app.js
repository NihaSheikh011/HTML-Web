
// "Hello World" Text      => String 
// 50            Number    => Integer 
// 2.5           Decimal   => Float 
// True/False    Sahi/Ghlt => Boolean   
// console.log(50.6)	

// Arithmatical Operators 
// +    Addition
// -    Subtraction
// /    Division
// *    Multipliation
// %    Modulas 
// BODMAS

// Assignment Operator 
// = 
// +=
// -=


// Increment or Decrement Operators
// ++
// --

// Comparision Operators
// >
// <
// == (Equal)
// === (Strickly Equal)
// >=
// <=
// != (Not Equal)

// var a = parseFloat(prompt("Enter 1st Value: ",10))
// var b = parseFloat(prompt("Enter 2nd Value: ",20))
// var c = a/b
// var d = a/b
// var, let, const  

// c = Math.round(c)
// c = Math.floor(c)
// c = Math.ceil(c)
// c = c.toFixed(3)

// var c = Math.floor(Math.random() * 6) + 1 ;
// var d = Math.random()
// document.writeln("<h1>",c,"</h1>")
// document.writeln("<h1>",d,"</h1>")

// let a = parseFloat(prompt("Enter a Number: "))


// if(isNaN(a)){
//     alert("Your input is Not a Number")
// }

// else{

// let b =  parseFloat(prompt("Enter a 2nd Number: "))

//  if(isNaN(b)){
//     alert("Your 2nd input is not a number")
//  }

//  else{
//     alert("Note: Press + for Addition, Press - for Subtraction, Press x for Multiplication, Press / for Division")
// let c = prompt("Enter Operator: ")   
// if(c == "+"){
//     document.writeln("<h1> Your Answer is: ",a+b,"</h1>")
// }

// else if(c == "-"){
//     document.writeln("<h1> Your Answer is: ",a-b,"</h1>")
// }

// else if(c == "x"){
//     document.writeln("<h1> Your Answer is: ",a*b,"</h1>")
// }

// else if(c == "/"){
//     document.writeln("<h1> Your Answer is: ",(a/b).toFixed(2),"</h1>")
// }

// else{
//    document.writeln("<h1> Invalid Operator</h1>") 
// }
//  }
// }





// if(a>b){
// document.writeln("<h1>Greater</h1>")
// }

// else if(a<b){
//   document.writeln("<h1>Lesser</h1>")  
// }

// else if(a==b){
//   document.writeln("<h1>Equal</h1>")  
// }
// else{
//   document.writeln("<h1>Invalid Input</h1>")  
// }


// let uname = prompt("Enter Your Good Name: ")

// if(isNaN(uname)){

// uname = uname.toUpperCase()

// let totalmarks = parseInt(prompt("Enter Total Marks / Out of"))

// let eng = parseFloat(prompt("English Marks: "))



// if(eng<=100){
// let urdu = parseFloat(prompt("Urdu Marks: "))

// if(urdu<=100){
// let phy = parseFloat(prompt("Physics Marks: "))

// if(phy<=100){
// let chem = parseFloat(prompt("Chemistry Marks: "))

// if(chem<=100){

//         let obt =  eng + urdu + phy + chem

// let per = obt/totalmarks*100

// document.writeln("<h2> Welcome: ",uname,"</h2>")
//     document.writeln("<h2> Obtained: ",obt,"</h2>")
//     document.writeln("<h2> Percentage: ",per.toFixed(2),"</h2>")

// if(per >= 80){
    
//     document.writeln("<h2> Grade: A+</h2>")
// }

// else if(per >= 70){
//  document.writeln("<h2> Grade: A</h2>")
// }
// else if(per >= 60){
//  document.writeln("<h2> Grade: B</h2>")
// }
// else if(per >= 50){
//  document.writeln("<h2> Grade: C</h2>")
// }
// else if(per >= 40){
//  document.writeln("<h2> Grade: D</h2>")
// }

// else{
//  document.writeln("<h2> Fail</h2>")

// }

// }

// else{
//     alert("Marks must be less than 100")
// }

// }

// else{
//     alert("Marks must be less than 100")
// }
// }

// else{
//     alert("Marks must be less than 100")
// }
    
// }

// else{
//     alert("Marks must be less than 100")
// }

// }

// else{
//     alert("User Name Invalid")
// }



// let email = prompt("Enter Email : ")
// let pass = prompt("Enter Passsword: ")

// // and && OR ||

// if(email == "" || pass == ""){
//     alert("Please fill all fields")
// }

// else{


// if(email == "zohaib@gmail.com" && pass == "zohaib123"){
//     alert("Welcome Zohaib")

// }

// else{
//     alert("Invalid User")
// }

// }

// if(localStorage.getItem("username") == null ){
//    let uname = prompt("Enter User Name : ")
// let email = prompt("Enter Email : ")
// let pass = prompt("Enter Passsword: ")

// localStorage.setItem("username",uname)
// localStorage.setItem("email",email)
// localStorage.setItem("pass",pass) 
// }

// else{
//     let email = prompt("Enter Email : ")
//     let pass = prompt("Enter Passsword: ")
//    if(email == localStorage.getItem("email") && pass == localStorage.getItem("pass")){
//     alert("Welcome: "+ localStorage.getItem("username"))
// }

// else{
//     alert("Invalid User")
// }

// }




//a.push(10) insert value at the end of array  
//a.pop() delete value at the end of array  
// a.unshift("Hello") 
// a.shift()

// let arr = a.splice(2,1)

// let newarr = a.slice(3)

// document.writeln("<h1>",a,"</h1>")
// document.writeln("<h1>",arr,"</h1>")
// document.writeln("<h1>",newarr,"</h1>")
// LOOP
// FOR 
// WHILE 

//  let a = [20,"Zohaib",2.5,"Ahmed",25,"abc",200]

// let b = "HEllow World"
// let i = 0

// while(i<a.length){
    
//     document.writeln("<h1>",a[i],"</h1>")
 
//     i++
// }

// let check = true
// while(check){
//     let table = parseInt(prompt("Enter a number: "))
// let limit = parseInt(prompt("Enter limit: "))

// if(table<100 && limit<50){

// for(var a=1; a<=limit; a++){
// document.writeln("<h1>", table," x ",a," = ",a*table,"</h1>")
// }
// check = false
// }
// else{
//     alert("Table number is Less then 100 and its limit must be less than 50")
// }
// }

// let flag = true

// while(flag){
    
// let user = prompt("Enter User Name: ")
// let pass = prompt("Enter Password: ")


// if(user == "zohaib" && pass == "123"){

//     document.writeln("<h1>Welcome</h1>")
//     flag = false
// }

// else{
//     alert("Invalid")
// }
// }
//  let a = [20,"Zohaib",2.5,"Ahmed",25,"abc",200]



// let i = 0

//  while(i<a.length){

// if(a[i] != "Zohaib" && a[i] != "Ahmed"){
//  document.writeln(a[i])
// }
//        i++
//  }


// let b = ["a","d","c","d","d","c","a","e","d","e","a"]
// let d = []


// let c = ["Haris","Ubaid","Zohaib","Rukhsar","Sameer","Khushi"]

// // let d = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m","n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]

// // let e = []

// // for(let i =0; i<d.length; i++){

// //     for(let j=0; j<c.length; j++){
//         // let nam = c[j]
// //         if(nam[0].toLocaleLowerCase() == d[i]){
// //             e.push(c[j])
// //         }

// //     }

// // }

// document.writeln(c.sort())

// function showmore(){
//     // document.getElementById("shpara").style.display = "block"
//     document.getElementById("shpara").classList.add("para")
//     document.getElementById("sh").innerHTML = "Show Less"
// }

// function showless(){
//    document.getElementById("shpara").classList.remove("para")
//     document.getElementById("sh").innerHTML = "Show More" 
// }

// function showml(){

//     var a = document.getElementById("sh").innerHTML

//     if(a == "Show More"){
//         showmore()
//     }

//     else{
//         showless()
//     }

// }


// function txt(){
//         var a = document.getElementById("txt").value;
//         // document.getElementById("box").innerHTML = a;
//         document.getElementById("box").style.backgroundColor = a;
// }

// function width(){
//         var w = document.getElementById("width").value;
//         document.getElementById("number").value = w;
// }

// function height(){
//         var h = document.getElementById("height").value;
//          document.getElementById("number").value = h;
// }

// function radius(){
//         var r = document.getElementById("radius").value;
//         document.getElementById("number").value = r;
// }

// function cont(){
//     let cw = document.getElementById("cw").value;
//     document.getElementById("cont").style.width = cw
    
//     let hw = document.getElementById("hw").value;
//     let hh = document.getElementById("hh").value;
//     let hc = document.getElementById("hc").value;
//     let hws = document.getElementById("hws").value;
//     let hhs = document.getElementById("hhs").value;

//     document.getElementById("head").style.width = hw + hws;
//     document.getElementById("head").style.height = hh + hhs;
//     document.getElementById("head").style.backgroundColor = hc;

//     // Nav
//     let nw = document.getElementById("nw").value;
//     let nh = document.getElementById("nh").value;
//     let nc = document.getElementById("nc").value;
//     let nws = document.getElementById("nws").value;
//     let nhs = document.getElementById("nhs").value;

//     document.getElementById("nav").style.width = nw + nws;
//     document.getElementById("nav").style.height = nh + nhs;
//     document.getElementById("nav").style.backgroundColor = nc;
// }

// function calc(a,b){
//     let ab = a*b
//     return ab
// }

// document.writeln(`<h1>${calc(2,3)}</h1>`)

$(document).ready(function() {
    
let options = [];

$(document).ready(function() {
    $("#submitBtn").click(function() {
        let inputValue = $("#inputValue").val();
        if (inputValue !== "") {
            options.push(inputValue);
            $("#dropdownMenu").empty();
            $.each(options, function(index, value) {
                $("#dropdownMenu").append(<option value="${value}">${value}</option>);
            });
            $("#inputValue").val(""); 
        }
    });
})

    
});


