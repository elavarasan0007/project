/* ==========================================================
   Road Titans - Popup forms (modals) + shared helpers
   Every form on the site opens as a popup. Any link or button
   with data-popup="name" opens that popup.
   ========================================================== */
function escHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const RT = (function () {
  const FORMS = {
 "login": {
  "wide": false,
  "html": "<span class=\"eyebrow\">Welcome back<\/span>\n      <h1>Login to Road Titans<\/h1>\n      <p class=\"muted\">Access your bookings and vehicle services.<\/p>\n      <form id=\"loginForm\">\n        <label>Email address\n          <input id=\"loginEmail\" type=\"email\" placeholder=\"you@example.com\" required>\n        <\/label>\n        <label>Password\n          <input id=\"loginPassword\" type=\"password\" placeholder=\"Enter your password\" required>\n        <\/label>\n        <button class=\"btn btn-primary full\" type=\"submit\">Login<\/button>\n        <p id=\"loginMessage\" class=\"form-message\"><\/p>\n      <\/form>\n      <p class=\"auth-bottom\">New to Road Titans? <a href=\"register.html\" data-popup=\"register\">Create an account<\/a><\/p>"
 },
 "register": {
  "wide": false,
  "html": "<span class=\"eyebrow\">Join Road Titans<\/span>\n      <h1>Create your account<\/h1>\n      <p class=\"muted\">Book and manage your vehicle services in one place.<\/p>\n      <form id=\"registerForm\">\n        <label>Full name\n          <input id=\"regName\" type=\"text\" placeholder=\"Your name\" required>\n        <\/label>\n        <label>Email address\n          <input id=\"regEmail\" type=\"email\" placeholder=\"you@example.com\" required>\n        <\/label>\n        <label>Phone number\n          <input id=\"regPhone\" type=\"tel\" placeholder=\"Phone number\" required>\n        <\/label>\n        <label>Password\n          <input id=\"regPassword\" type=\"password\" minlength=\"8\" placeholder=\"At least 8 characters\" required>\n        <\/label>\n        <button class=\"btn btn-primary full\" type=\"submit\">Create Account<\/button>\n        <p id=\"registerMessage\" class=\"form-message\"><\/p>\n      <\/form>\n      <p class=\"auth-bottom\">Already registered? <a href=\"login.html\" data-popup=\"login\">Login<\/a><\/p>"
 },
 "booking": {
  "wide": true,
  "html": "<span class=\"eyebrow\">Service appointment<\/span>\n      <h1>Book your service<\/h1>\n      <p class=\"muted\">Enter your vehicle and appointment details.<\/p>\n\n      <form id=\"bookingForm\">\n        <label>Workshop\n          <select id=\"bookingWorkshop\" required>\n            <option value=\"\">Select a workshop<\/option>\n          <\/select>\n        <\/label>\n\n        <div class=\"form-row\">\n          <label>Service\n            <select id=\"bookingService\" required>\n              <option value=\"\">Select a service<\/option>\n              <option>General Service<\/option>\n              <option>Puncture Repair<\/option>\n              <option>Petrol / Fuel Delivery<\/option>\n              <option>Oil Change<\/option>\n              <option>Brake Repair<\/option>\n              <option>Battery Service<\/option>\n              <option>Tyre Replacement<\/option>\n              <option>Water Wash<\/option>\n              <option>AC Service (Car)<\/option>\n              <option>Wheel Alignment (Car)<\/option>\n              <option>Engine Repair<\/option>\n              <option>Clutch and Gear Repair<\/option>\n              <option>Spare Parts Fitting<\/option>\n            <\/select>\n          <\/label>\n          <label>Service mode\n            <select id=\"serviceMode\" required>\n              <option>Visit workshop<\/option>\n              <option>Pickup and drop<\/option>\n              <option>Roadside / doorstep<\/option>\n            <\/select>\n          <\/label>\n        <\/div>\n\n        <fieldset>\n          <legend>Vehicle details<\/legend>\n          <div class=\"form-row\">\n            <label>Vehicle type\n              <select id=\"vehicleType\" required>\n                <option value=\"\">Choose vehicle<\/option>\n                <option>Bike<\/option>\n                <option>Car<\/option>\n                <option>Auto<\/option>\n              <\/select>\n            <\/label>\n            <label>Fuel type\n              <select id=\"fuelType\" required>\n                <option value=\"\">Select fuel type<\/option>\n                <option>Petrol<\/option>\n                <option>Diesel<\/option>\n                <option>Electric<\/option>\n                <option>CNG<\/option>\n                <option>LPG<\/option>\n                <option>Hybrid<\/option>\n              <\/select>\n            <\/label>\n          <\/div>\n          <div class=\"form-row\">\n            <label>Brand\n              <input id=\"vehicleBrand\" list=\"brandList\" required placeholder=\"e.g. Honda\">\n            <\/label>\n            <label>Model\n              <input id=\"vehicleModel\" required placeholder=\"e.g. Activa 6G\">\n            <\/label>\n          <\/div>\n          <label>Vehicle number\n            <input id=\"vehicleNumber\" required pattern=\"[A-Za-z]{2}[ -]?[0-9]{1,2}[ -]?[A-Za-z]{0,3}[ -]?[0-9]{4}\" title=\"Example: TN 01 AB 1234\" placeholder=\"TN 01 AB 1234\">\n          <\/label>\n        <\/fieldset>\n\n        <label>Preferred date\n          <input id=\"bookingDate\" type=\"date\" required>\n        <\/label>\n\n        <datalist id=\"brandList\">\n          <option value=\"Honda\">\n          <option value=\"Hero\">\n          <option value=\"TVS\">\n          <option value=\"Bajaj\">\n          <option value=\"Royal Enfield\">\n          <option value=\"Yamaha\">\n          <option value=\"Suzuki\">\n          <option value=\"KTM\">\n          <option value=\"Maruti Suzuki\">\n          <option value=\"Hyundai\">\n          <option value=\"Tata\">\n          <option value=\"Mahindra\">\n          <option value=\"Toyota\">\n          <option value=\"Kia\">\n          <option value=\"Piaggio\">\n          <option value=\"Atul\">\n          <option value=\"Force\">\n          <option value=\"MG\">\n          <option value=\"Skoda\">\n          <option value=\"Volkswagen\">\n        <\/datalist>\n\n        <button class=\"btn btn-primary full\" type=\"submit\">Confirm Booking<\/button>\n        <p id=\"bookingMessage\" class=\"form-message\"><\/p>\n      <\/form>\n\n      <p class=\"form-note\">This is a frontend demonstration. Booking will be stored in MySQL after backend integration.<\/p>"
 },
 "track": {
  "wide": true,
  "html": "<span class=\"eyebrow\">Booking updates<\/span>\n      <h1>Track your service<\/h1>\n      <p class=\"muted\">Enter your booking or store order ID to view the latest status.<\/p>\n\n      <form id=\"statusForm\">\n        <label>Booking or Order ID\n          <input id=\"bookingId\" type=\"number\" min=\"1\" required placeholder=\"e.g. 1001 or 5001\">\n        <\/label>\n        <button class=\"btn btn-primary full\" type=\"submit\">Check Status<\/button>\n      <\/form>\n\n      <div id=\"bookingDetails\" class=\"booking-result\"><\/div>\n\n      <p class=\"form-note\">Demo bookings are stored in this browser only until backend integration.<\/p>"
 },
 "workshopReg": {
  "wide": true,
  "html": "<span class=\"eyebrow\">Partner with us<\/span>\n      <h1>Register your workshop<\/h1>\n      <p class=\"muted\">Add your workshop details, location and vehicle information so customers nearby can find you.<\/p>\n\n      <form id=\"workshopForm\">\n        <label>Workshop name\n          <input id=\"shopName\" required placeholder=\"e.g. Sri Motors\">\n        <\/label>\n\n        <div class=\"form-row\">\n          <label>Contact number\n            <input id=\"shopPhone\" required type=\"tel\" placeholder=\"Phone number\">\n          <\/label>\n          <label>Service type\n            <select id=\"shopType\">\n              <option>Bike, Car &amp; Auto<\/option>\n              <option>Bike &amp; Car<\/option>\n              <option>Bike<\/option>\n              <option>Car<\/option>\n              <option>Auto<\/option>\n            <\/select>\n          <\/label>\n        <\/div>\n\n        <label>Workshop address\n          <textarea id=\"shopAddress\" required placeholder=\"Street, area, city\"><\/textarea>\n        <\/label>\n\n        <div class=\"form-row\">\n          <label>Latitude\n            <input id=\"shopLatitude\" type=\"number\" step=\"any\" required placeholder=\"Latitude\">\n          <\/label>\n          <label>Longitude\n            <input id=\"shopLongitude\" type=\"number\" step=\"any\" required placeholder=\"Longitude\">\n          <\/label>\n        <\/div>\n\n        <button class=\"btn btn-dark full\" id=\"getShopLocation\" type=\"button\">Use my current location<\/button>\n\n        <fieldset>\n          <legend>Vehicle details<\/legend>\n          <div class=\"form-row\">\n            <label>Vehicle name\n              <input id=\"shopVehicleName\" required placeholder=\"e.g. Service van\">\n            <\/label>\n            <label>Brand\n              <input id=\"shopVehicleBrand\" list=\"brandList\" required placeholder=\"e.g. Tata\">\n            <\/label>\n          <\/div>\n          <div class=\"form-row\">\n            <label>Model\n              <input id=\"shopVehicleModel\" required placeholder=\"e.g. Ace Gold\">\n            <\/label>\n            <label>Vehicle number\n              <input id=\"shopVehicleNumber\" required pattern=\"[A-Za-z]{2}[ -]?[0-9]{1,2}[ -]?[A-Za-z]{0,3}[ -]?[0-9]{4}\" title=\"Example: TN 01 AB 1234\" placeholder=\"TN 01 AB 1234\">\n            <\/label>\n          <\/div>\n          <label>Fuel type\n            <select id=\"shopFuelType\" required>\n              <option value=\"\">Select fuel type<\/option>\n              <option>Petrol<\/option>\n              <option>Diesel<\/option>\n              <option>Electric<\/option>\n              <option>CNG<\/option>\n              <option>LPG<\/option>\n              <option>Hybrid<\/option>\n            <\/select>\n          <\/label>\n        <\/fieldset>\n\n        \n\n        <button class=\"btn btn-primary full\" type=\"submit\">Submit Workshop<\/button>\n        <p id=\"workshopMessage\" class=\"form-message\"><\/p>\n      <\/form>\n\n      <p class=\"form-note\">Workshop registration will be saved to the database after the Python backend is connected.<\/p>"
 }
};

  function addModal(name, html, wide) {
    if (document.getElementById("modal-" + name)) return;
    const wrap = document.createElement("div");
    wrap.className = "modal";
    wrap.id = "modal-" + name;
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.innerHTML = '<div class="modal-box' + (wide ? " wide" : "") + '"><button class="modal-close" type="button" aria-label="Close">&times;</button>' + html + "</div>";
    document.body.appendChild(wrap);
  }

  let onMsgClose = null;

  function close() {
    const msgBox = document.getElementById("modal-message");
    if (msgBox && msgBox.classList.contains("open") && onMsgClose) {
      const f = onMsgClose;
      onMsgClose = null;
      setTimeout(f, 0);
    }
    document.querySelectorAll(".modal.open").forEach((m) => m.classList.remove("open"));
    document.body.classList.remove("modal-open");
  }

  /* Popup message: RT.msg(title, text, "success" | "error" | "info", { actions: html, onClose: fn }) */
  function msg(title, text, type, opts) {
    opts = opts || {};
    type = type || "info";
    document.getElementById("msgIcon").className = "msg-icon " + type;
    document.getElementById("msgIcon").innerHTML = type === "success" ? "&#10003;" : type === "error" ? "!" : "i";
    document.getElementById("msgTitle").textContent = title;
    document.getElementById("msgText").textContent = text;
    document.getElementById("msgActions").innerHTML = opts.actions || '<button type="button" class="btn btn-primary msg-ok">OK</button>';
    open("message");
    onMsgClose = opts.onClose || null;
  }

  function open(name) {
    const m = document.getElementById("modal-" + name);
    if (!m) return;
    close();
    m.classList.add("open");
    document.body.classList.add("modal-open");
    const first = m.querySelector("input,select,textarea");
    if (first) setTimeout(() => first.focus(), 50);
  }

  function afterAuth() {
    if (document.body.dataset.popup) location.href = "index.html";
    else location.reload();
  }

  addModal("message", '<div class="msg-box"><div id="msgIcon" class="msg-icon"></div><h2 id="msgTitle"></h2><p id="msgText"></p><div class="msg-actions" id="msgActions"></div></div>', false);
  Object.keys(FORMS).forEach((n) => addModal(n, FORMS[n].html, FORMS[n].wide));

  document.addEventListener("click", function (e) {
    const link = e.target.closest("[data-popup]");
    if (link) {
      e.preventDefault();
      open(link.dataset.popup);
      return;
    }
    if (e.target.closest(".modal-close, .msg-ok") || e.target.classList.contains("modal")) close();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());

  /* show the user's name and Logout in the navbar after login */
  document.addEventListener("DOMContentLoaded", function () {
    const user = JSON.parse(localStorage.getItem("currentUser") || "null");
    const loginLink = document.querySelector('.navbar nav a[data-popup="login"]');
    const cta = document.querySelector(".navbar nav a.nav-cta");
    if (user && loginLink) {
      loginLink.textContent = "Logout (" + user.name.split(" ")[0] + ")";
      loginLink.removeAttribute("data-popup");
      loginLink.href = "#";
      loginLink.addEventListener("click", function (e) {
        e.preventDefault();
        localStorage.removeItem("currentUser");
        location.reload();
      });
      if (cta) cta.style.display = "none";
    }
    if (document.body.dataset.popup) open(document.body.dataset.popup);
  });

  return { addModal: addModal, open: open, close: close, msg: msg, afterAuth: afterAuth };
})();
