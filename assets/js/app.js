const cl = console.log ; 

const loginForm = document.getElementById('loginForm')
const emailControl = document.getElementById('email')
const passwordControl = document.getElementById('password')

function snackBar(msg, icon) {

    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000,
    });
}

function redirectTODashBoard(){
    window.location.href = 'dashboard.html'
}


function onLogin (credObj){
    return new Promise ((resolve , reject) => {
        setTimeout (() => {
            let success = (credObj.email = "kru@gmail.com" && credObj.password == '123QWE')
            if (success){
                let res = {
                    msg : 'Login Successfilly !!!',
                    token : 'JWT Token...', 
                    usreRole : "ADMIN"
                }
                resolve(res)
            }else{
                let err ={
                    msg : `Invalid email or password.`
                }
                reject(err)
            }
        },900);
    })
}


function onLoginSubmit(eve){
    eve.preventDefault();
    let cred ={
        email : emailControl.value ,
        password : passwordControl.value 
    }
    onLogin(cred)
        .then (res => {
            loginForm.reset();
            snackBar(res.msg, 'success')
            redirectToDashBoard()
        })
        .catch(err => {
            snackBar(err.msg, 'error')
        })
}

loginForm.addEventListener("submit" , onLoginSubmit)


