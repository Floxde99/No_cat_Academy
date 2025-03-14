document.querySelector("#contact-form").addEventListener("submit", function (event) {
  event.preventDefault();
  if (this.checkValidity()) {
    document.querySelector("#name").value = ""
    document.querySelector("#email").value = ""
    document.querySelector("#message").value = ""
    document.querySelector(".modal-background").classList.remove("hidden")
  } 
});

document.querySelector(".close-btn").addEventListener("click", ()=> {
  document.querySelector(".modal-background").classList.add("hidden")
})