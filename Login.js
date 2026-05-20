let username = document.querySelector("#username");
let password = document.querySelector("#password");
let form = document.querySelector(".form");
form.addEventListener("submit",
    (event)=>
    {
        event.preventDefault();
        if(username.value==="" || password.value==="")
        {
            alert("Please enter values");
            return;
        }
        if(username.value==="root"&&password.value==="1234")
        {
            alert("Login successful");
            window.location.href="./quiz.html";
        }
        else
    {
       alert("Doesn't match");
    }    
    }
);