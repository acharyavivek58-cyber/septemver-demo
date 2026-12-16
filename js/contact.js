/* ==========================================================================
   SeptemVer — Contact form (contact.html)
   Demo only: validates fields, then builds a pre-filled WhatsApp message.
   Nothing is stored or transmitted by the page itself.
   ========================================================================== */

(function () {
  var form = document.getElementById("contactForm");
  if (!form) return;

  var panel = document.getElementById("contactSent");
  var waLink = document.getElementById("contactWa");

  function setError(el, on) {
    var field = el.closest(".field");
    if (field) field.classList.toggle("has-error", on);
  }

  form.addEventListener("input", function (e) {
    if (e.target && e.target.closest && e.target.closest(".field")) setError(e.target, false);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("cName");
    var phone = document.getElementById("cPhone");
    var topic = document.getElementById("cTopic");
    var message = document.getElementById("cMessage");

    var bad = null;
    var nameOk = name.value.trim().length >= 2;
    var phoneOk = phone.value.replace(/\D/g, "").length >= 10;
    var msgOk = message.value.trim().length >= 5;

    setError(name, !nameOk); if (!nameOk) bad = bad || name;
    setError(phone, !phoneOk); if (!phoneOk) bad = bad || phone;
    setError(message, !msgOk); if (!msgOk) bad = bad || message;

    if (bad) {
      SV.toast("Please complete the highlighted fields.");
      bad.focus();
      return;
    }

    var text = "Hello SeptemVer!\n\n" +
      "Name: " + name.value.trim() + "\n" +
      "Phone: " + phone.value.trim() + "\n" +
      "Topic: " + topic.value + "\n\n" +
      message.value.trim();

    waLink.href = SV.waLink(text);
    panel.classList.add("is-visible");
    panel.scrollIntoView({ behavior: "smooth", block: "center" });
    SV.toast("Message prepared — open WhatsApp to send it.");
  });
})();
