(function () {
  var forms = document.querySelectorAll("[data-quote-form]");
  for (var i = 0; i < forms.length; i += 1) {
    forms[i].addEventListener("submit", onSubmit);
  }

  function onSubmit(event) {
    var form = event.currentTarget;
    var trap = form.querySelector("[data-honeypot]");
    var method = form.querySelector("[name='contact_method']");
    var email = form.querySelector("[name='email']");

    if (email) email.setCustomValidity("");

    if (trap) {
      var tripped = trap.type === "checkbox" ? trap.checked : String(trap.value || "").trim() !== "";
      if (tripped) {
        event.preventDefault();
        return;
      }
    }

    if (method && email && method.value === "email" && String(email.value || "").trim() === "") {
      event.preventDefault();
      email.setCustomValidity("Add an email address if you want a written reply.");
      email.reportValidity();
    }
  }
})();
