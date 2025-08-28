let RegFirstName = document.getElementById("RegFirstName");
let RegLastName = document.getElementById("RegLastName");
let RegEmail = document.getElementById("RegEmail");
let RegGender = document.getElementById("RegGender");
let RegPassword = document.getElementById("RegPassword");
let RegBtn = document.getElementById("RegBtn");
let RegCheck = false;
let userArr =[];
let addBtn = document.getElementById("addBtn");
let id = crypto.randomUUID();



function registerUser() {
    if (RegFirstName.value == "" || RegFirstName.value == null) {
        RegFirstName.nextElementSibling.innerHTML = "First name required";
        RegCheck = true;
    } else {
        RegFirstName.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegLastName.value == "" || RegLastName.value == null) {
        RegLastName.nextElementSibling.innerHTML = "Last name required";
        RegCheck = true;
    } else {
        RegLastName.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegEmail.value == "" || RegEmail.value == null) {
        RegEmail.nextElementSibling.innerHTML = "Email is required";
        RegCheck = true;
    } else {
        RegEmail.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegGender.value == "" || RegGender.value == null) {
        RegGender.nextElementSibling.innerHTML = "Required selection";
        RegCheck = true;
    } else {
        RegGender.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegPassword.value == "" || RegPassword.value == null) {
        RegPassword.nextElementSibling.innerHTML = "Password is required";
        RegCheck = true;
    } else {
        RegPassword.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }

    if(RegCheck == false) {
        let user_details = {
            user_id: id,
            first_name: RegFirstName.value,
            last_name: RegLastName.value,
            email: RegEmail.value,
            gender: RegGender.value, 
            password: RegPassword.value       
        };
        let previousUsers = localStorage.getItem("StickifyUsers");
        if (previousUsers != null) {
            userArr = JSON.parse(previousUsers);
        }
        userArr.push(user_details);
        localStorage.setItem("StickifyUsers", JSON.stringify(userArr));
        alert("Registration Successful");
        window.location.href = "./login.html";
    }
}
RegBtn.addEventListener("click", registerUser);




// addBtn.addEventListener("click", function() {
//     let my_number =23;
//     let my_name = "Grace";
//     let obj ={ name: "Sarah", age:24};
//     localStorage.setItem("myNum", my_number);
//     localStorage.setItem("myName", my_name);
//     localStorage.setItem("myObj", JSON.stringify(obj));
//     alert("Item Saved");
// });

// getBtn.addEventListener("click", function() {
//     let my_num = localStorage.getItem("myNum");
//     let my_name = localStorage.getItem("myName")
//   
//     localStorage.setItem("myNum", my_number);
//     localStorage.setItem("myName", my_name);
//     localStorage.setItem("myObj", JSON.stringify(obj));
// });

// if(previousUsers == null) {
//             userArr.push(user_details);
//             localStorage.setItem("StickifyUsers", JSON.stringify(userArr));
//             alert("Registration Successful");
//         } else {
//             console.log(previousUsers);
//             userArr = JSON.parse(previousUsers);
//             userArr.push(user_details);
//             localStorage.setItem("StickifyUsers", JSON.stringify(userArr));
//             alert("Registration Successful");
//         }
//         window.location.href = "./login.html";