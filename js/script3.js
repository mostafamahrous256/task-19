// let password = "123456";
var password = +prompt("enter your password")
// let confirmPassword = "12356";
var confirmPassword = +prompt("enter your confirmPassword")

if(password === confirmPassword ){
    console.log("Password is valid")
}else{
    console.log("Password is not valid")
}