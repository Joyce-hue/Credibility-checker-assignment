// let arr = [
//     {username: "peter", gender: "male"},
//     {username: "Maria", gender: "female"},
//     {username: "David", gender: "male"}
// ];

// // console.log(arr);

// let findUser = {};

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i].username === "Maria") {
//         console.log(arr[i]);
//         findUser = arr[i];
//     } else {
//         findUser = {};
//     }
// }

// if (findUser.username) {
//     alert("User Found");
// } else {
//     alert("User does not exist");
// }

let LoginEmail = document.getElementById("LoginEmail");
let LoginPassword = document.getElementById("LoginPassword");
let LoginBtn = document.getElementById("LoginBtn");

function LoginUser() {
    let registeredUsers = localStorage.getItem("StickifyUsers");
    if (registeredUsers == null) {
        alert("User not Found");
        return;
    }
    let allUsers = JSON.parse(registeredUsers);
    let userObj = {};
    console.log(allUsers)
    for (let i = 0; i < allUsers.length; i++) {
        if (allUsers[i].email == LoginEmail.value && allUsers[i].password == LoginPassword.value) {
            userObj = allUsers[i];
            break;
        } else {
            userObj = {};
        }
    }
    console.log(userObj)
    if (userObj.email) {
        alert("Login Successful");
        localStorage.setItem("StickifyLoggedUser", JSON.stringify(userObj));
        window.location.href = "./home.html";
    } else {
        alert("Invalid email address or password");
    }
    console.log(allUsers);
}
LoginBtn.addEventListener("click", LoginUser)