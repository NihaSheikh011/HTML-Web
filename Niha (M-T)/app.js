
let a = email
let b = password

function signUp() {

  if (a == "email" || b == "password") {
   alert("Signup Successful")
  }

  else {
    alert("Please correct fill all the feilds")

}
}

$(document).ready(function(){
  $("fa-check").click(function(){
    $(this).hide();
  });
})

