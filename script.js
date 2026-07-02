document.getElementById("contactForm")
.addEventListener("submit", async function(e){

e.preventDefault();

const data = {
name: document.querySelector('input[type="text"]').value,
email: document.querySelector('input[type="email"]').value,
message: document.querySelector('textarea').value
};

try{
const response = await fetch("http://localhost:5000/contact",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
});

alert("Form submitted successfully");

}catch(error){
alert("Error");
}

});