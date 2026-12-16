/**
 * Site enhancements for Chester Obligado's portfolio.
 * Contact form: validates and hands the message to the visitor's email app.
 */
(function () {
  "use strict";

  var CONTACT_EMAIL = "chesterobligado@gmail.com";

  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var subject = (data.get("subject") || "Portfolio inquiry").toString().trim();
      var message = (data.get("message") || "").toString().trim();

      var body = "Hi Chester,\n\n" + message + "\n\n— " + name + "\n" + email;
      var href =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = href;

      var note = form.querySelector(".form-feedback");
      if (note) {
        note.hidden = false;
        note.textContent = "Your email app should open with the message ready to send.";
      }
    });
  }

  var yearEls = document.querySelectorAll("[data-year]");
  var year = new Date().getFullYear().toString();
  yearEls.forEach(function (el) {
    el.textContent = year;
  });
})();
