function sendMail (){
    let parms = {
        name : document.getElementById("name").value,
        phone : document.getElementById("phone").value,
        message : document.getElementById("message").value
    }

    emailjs.send("service_j9r5bij","template_urgyy97",parms)

}