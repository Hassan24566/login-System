var usernamesignup=document.getElementById("usernamesignup");
var emailsignup=document.getElementById("emailsignup");
var passwordsignup=document.getElementById("passwordsignup");
var emaillogin=document.getElementById("emaillogin");
var passwordlogin=document.getElementById("passwordlogin");
var signUpButton=document.getElementById("signup");
var loginButton=document.getElementById("login");
var logoutButton=document.getElementById("logout");
var usernameSpan = document.getElementById("username");
var savedName = localStorage.getItem("username");
var usersArray = JSON.parse(localStorage.getItem("users")) || [];


if(signUpButton){
    
signUpButton.addEventListener("click",function(){
    var users={
        name:usernamesignup.value,
        email:emailsignup.value,
        password:passwordsignup.value
    };
    if (users.name === "" || users.email === "" || users.password === "") {
        alert("Please Enter all inputs");
        return;
    }
    var emailExists = false;
    for (var i = 0; i < usersArray.length; i++) {
        if (usersArray[i].email === users.email) {
        emailExists = true;
        break;
    }
    }
    if (emailExists) {
        alert("This email already exists please enter another email");
        return;
    }

    usersArray.push(users);
    localStorage.setItem("users", JSON.stringify(usersArray));
    alert("Account created successfully");
});
}


if(loginButton){

    loginButton.addEventListener("click",function(){
        if (emaillogin.value === "" || passwordlogin.value === "") {
            alert("Please Enter all inputs");
            return;
        }
        var useremail = false;
        for (var i = 0; i < usersArray.length; i++) {
            if (usersArray[i].email === emaillogin.value) {
                useremail = true;
            break;
        }
        }
        if (!useremail) {
            alert("This email doesnt exists");
            return;
        }
        var userpass = false;
        for (var i = 0; i < usersArray.length; i++) {
            if (usersArray[i].password === passwordlogin.value) {
                userpass = true;
            break;
        }
        }
        if (!userpass) {
            alert("This pass wrong ");
            return;
        }
        for (var i = 0; i < usersArray.length; i++) {
            if (usersArray[i].email === emaillogin.value && usersArray[i].password === passwordlogin.value) {
                localStorage.setItem("username", usersArray[i].name);
                window.location.href = "home.html";
                break;
            }
        }
    });
}
if (usernameSpan && savedName) {
    usernameSpan.innerHTML = savedName;
}
if(logoutButton){
    logoutButton.addEventListener("click",function(){
        window.location.href = "login.html";
    })
}