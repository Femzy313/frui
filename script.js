const menuBar = document.querySelector('.hanburger img');
const links = document.querySelector('.links-container');
const form = document.getElementById('userForm');



menuBar.addEventListener('click', (e) =>{
    e.preventDefault()
   links.classList.toggle ('active');
   window.addEventListener('scroll', ()=>{
    links.classList.remove ('active');
   });
   
});

function openWhatsapp() {
    const phoneNumber = "2348110778662";
    const message = "Hello, I'm interested in your service!";
    const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(url, "_blank")
}
function openfacebook() {
    const url = "https://www.facebook.com/profile.php?id=61580897810667";
    window.open(url, "-blank")
}


(function(){
   emailjs.init("N2IZgeaumsrzxbhNk");
}) ();



form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("form submitted succefully")
     emailjs.sendForm("service_l62ns1p", "template_dsx1644", form)
    .then(() => {
        alert("message sent successfully!");
        form.reset();
    }, (error) => {
        alert("Failed to send message. Try again.");
        console.log(error);
    })
})