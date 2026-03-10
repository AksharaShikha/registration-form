const form = document.getElementById("form")

const name = document.getElementById("name")
const email = document.getElementById("email")
const phone = document.getElementById("phone")
const password = document.getElementById("password")

const nameError = document.getElementById("nameError")
const emailError = document.getElementById("emailError")
const phoneError = document.getElementById("phoneError")

const toggle = document.getElementById("toggle")
const strengthBar = document.getElementById("strengthBar")

// name validation
name.addEventListener("input", ()=>{
if(name.value.length < 3){
nameError.textContent="Name must be at least 3 characters"
}else{
nameError.textContent=""
}
})

// email validation
email.addEventListener("input", ()=>{
const pattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/
if(!email.value.match(pattern)){
emailError.textContent="Invalid email"
}else{
emailError.textContent=""
}
})

// phone validation
phone.addEventListener("input", ()=>{
if(phone.value.length !== 10){
phoneError.textContent="Phone must be 10 digits"
}else{
phoneError.textContent=""
}
})

// password strength
password.addEventListener("input", ()=>{

let strength = 0

if(password.value.length > 5) strength++
if(/[A-Z]/.test(password.value)) strength++
if(/[0-9]/.test(password.value)) strength++
if(/[@$!%*?&]/.test(password.value)) strength++

let width = strength * 25
strengthBar.style.width = width + "%"

})

// show hide password
toggle.addEventListener("click", ()=>{

if(password.type === "password"){
password.type = "text"
toggle.textContent="Hide"
}else{
password.type = "password"
toggle.textContent="Show"
}

})

// form submit
form.addEventListener("submit",(e)=>{

e.preventDefault()

const data = {
name:name.value,
email:email.value,
phone:phone.value,
password:password.value
}

let submissions = JSON.parse(localStorage.getItem("submissions")) || []

submissions.push(data)

localStorage.setItem("submissions", JSON.stringify(submissions))

alert("Form Submitted!")

form.reset()
strengthBar.style.width="0%"

})
