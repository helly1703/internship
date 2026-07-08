const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    if(form.checkValidity()){

        alert("Registration Successful!");

        form.reset();

    }else{

        form.reportValidity();

    }

});