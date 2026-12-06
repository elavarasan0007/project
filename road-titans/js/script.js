/* ==========================================================
   Road Titans - Main Script (frontend demo, uses localStorage)
   ========================================================== */

document.documentElement.classList.add("js");

/* ---------- 1. Dark / Light Theme ---------- */
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const nav = document.querySelector(".navbar nav");
  const button = document.createElement("button");

  button.className = "theme-toggle";
  button.type = "button";
  button.title = "Switch dark / light mode";
  if (nav) nav.appendChild(button);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  }

  button.addEventListener("click", function () {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  applyTheme(saved || (prefersDark ? "dark" : "light"));
})();

/* ---------- 2. Helpers ---------- */
function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function showMessage(id, text, isSuccess) {
  const box = document.getElementById(id);
  if (!box) return;
  box.textContent = text;
  box.className = "form-message " + (isSuccess ? "success" : "error");
}

/* ---------- 3. Sample Workshops ---------- */
const sampleWorkshops = [
  { name: "Sri Motors", type: "Bike & Car", address: "Anna Nagar, Chennai", phone: "9876543210", lat: 13.085, lng: 80.2101, rating: 4.8 },
  { name: "Speed Auto Care", type: "Car", address: "T. Nagar, Chennai", phone: "9876543211", lat: 13.0418, lng: 80.2341, rating: 4.6 },
  { name: "Two Wheeler Hub", type: "Bike", address: "Velachery, Chennai", phone: "9876543212", lat: 12.9815, lng: 80.218, rating: 4.7 },
  { name: "City Garage", type: "Bike & Car", address: "Tambaram, Chennai", phone: "9876543213", lat: 12.9249, lng: 80.1, rating: 4.5 }
];

function getAllWorkshops() {
  return sampleWorkshops.concat(getData("workshops"));
}

function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/* ---------- 4. Scroll Reveal Animation ---------- */
(function () {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
})();

/* ---------- 5. Customer Reviews Slider ---------- */
(function () {
  const track = document.getElementById("reviewTrack");
  if (!track) return;

  const step = () => track.querySelector(".review-card").offsetWidth + 22;
  let timer;

  function slide(direction) {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;
    if (direction > 0 && atEnd) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * step(), behavior: "smooth" });
    }
  }

  function startAuto() {
    timer = setInterval(() => slide(1), 4000);
  }

  document.getElementById("reviewPrev").addEventListener("click", () => slide(-1));
  document.getElementById("reviewNext").addEventListener("click", () => slide(1));
  track.addEventListener("mouseenter", () => clearInterval(timer));
  track.addEventListener("mouseleave", startAuto);
  startAuto();
})();

/* ---------- 6. Register ---------- */
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const users = getData("users");
    const email = document.getElementById("regEmail").value.trim().toLowerCase();

    if (users.some((u) => u.email === email)) {
      RT.msg("Already registered", "This email is already registered. Please login instead.", "error", { actions: '<button type="button" class="btn btn-primary" data-popup="login">Go to Login</button>' });
      return;
    }

    users.push({
      name: document.getElementById("regName").value.trim(),
      email: email,
      phone: document.getElementById("regPhone").value.trim(),
      password: document.getElementById("regPassword").value
    });

    saveData("users", users);
    registerForm.reset();
    RT.msg("Account created", "Welcome to Road Titans! You can login now.", "success", { actions: '<button type="button" class="btn btn-primary" data-popup="login">Login now</button>' });
  });
}

/* ---------- 7. Login ---------- */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const user = getData("users").find((u) => u.email === email && u.password === password);

    if (!user) {
      RT.msg("Login failed", "Invalid email or password. Please try again.", "error", { actions: '<button type="button" class="btn btn-primary" data-popup="login">Try again</button>' });
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    RT.msg("Welcome back", "Hello " + user.name + ", you are logged in.", "success", { onClose: RT.afterAuth });
  });
}

/* ---------- 8. Workshop Registration ---------- */
const workshopForm = document.getElementById("workshopForm");

if (workshopForm) {
  const plate = document.getElementById("shopVehicleNumber");
  plate.addEventListener("input", () => (plate.value = plate.value.toUpperCase()));

  document.getElementById("getShopLocation").addEventListener("click", function () {
    if (!navigator.geolocation) {
      showMessage("workshopMessage", "Geolocation is not supported.", false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      function (pos) {
        document.getElementById("shopLatitude").value = pos.coords.latitude.toFixed(6);
        document.getElementById("shopLongitude").value = pos.coords.longitude.toFixed(6);
        showMessage("workshopMessage", "Location added.", true);
      },
      function () {
        showMessage("workshopMessage", "Could not get your location.", false);
      }
    );
  });

  workshopForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const workshops = getData("workshops");

    workshops.push({
      name: document.getElementById("shopName").value.trim(),
      type: document.getElementById("shopType").value,
      address: document.getElementById("shopAddress").value.trim(),
      phone: document.getElementById("shopPhone").value.trim(),
      lat: parseFloat(document.getElementById("shopLatitude").value),
      lng: parseFloat(document.getElementById("shopLongitude").value),
      rating: 4.0,
      vehicleName: document.getElementById("shopVehicleName").value.trim(),
      vehicleBrand: document.getElementById("shopVehicleBrand").value.trim(),
      vehicleModel: document.getElementById("shopVehicleModel").value.trim(),
      vehicleNumber: plate.value.trim(),
      fuelType: document.getElementById("shopFuelType").value
    });

    saveData("workshops", workshops);
    workshopForm.reset();
    RT.msg("Workshop submitted", "Thank you! Your workshop details have been received.", "success");
  });
}

/* ---------- 9. Workshops Page (map + list) ---------- */
const workshopList = document.getElementById("workshopList");

if (workshopList) {
  const map = L.map("map").setView([13.0827, 80.2707], 11);
  const markerLayer = L.layerGroup().addTo(map);
  let userMarker = null;

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  function renderWorkshops(userPos) {
    const workshops = getAllWorkshops().map((w) => ({ ...w }));

    if (userPos) {
      workshops.forEach((w) => (w.distance = getDistance(userPos.lat, userPos.lng, w.lat, w.lng)));
      workshops.sort((a, b) => a.distance - b.distance);
    }

    markerLayer.clearLayers();
    workshopList.innerHTML = "";

    workshops.forEach((w) => {
      L.marker([w.lat, w.lng]).addTo(markerLayer).bindPopup("<b>" + w.name + "</b><br>" + w.address);

      const distance = w.distance !== undefined ? "<p>Distance: " + w.distance.toFixed(1) + " km</p>" : "";

      workshopList.innerHTML += `
        <article class="workshop-card">
          <h3>${w.name}</h3>
          <span class="stars" style="--rating:${w.rating || 4}"></span>
          <p>Services: ${w.type}</p>
          <p>Address: ${w.address}</p>
          <p>Phone: ${w.phone}</p>
          ${distance}
          <a class="btn btn-primary" href="booking.html" data-popup="booking">Book Service</a>
        </article>`;
    });

    document.getElementById("resultCount").textContent = workshops.length + " workshops found";
  }

  document.getElementById("findNearbyBtn").addEventListener("click", function () {
    const message = document.getElementById("locationMessage");

    if (!navigator.geolocation) {
      message.textContent = "Geolocation is not supported by your browser.";
      return;
    }

    message.textContent = "Finding your location...";

    navigator.geolocation.getCurrentPosition(
      function (pos) {
        const userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };

        if (userMarker) map.removeLayer(userMarker);
        userMarker = L.marker([userPos.lat, userPos.lng]).addTo(map).bindPopup("You are here").openPopup();
        map.setView([userPos.lat, userPos.lng], 12);

        renderWorkshops(userPos);
        message.textContent = "Showing nearest workshops first.";
      },
      function () {
        message.textContent = "Location access denied. Showing sample workshops.";
      }
    );
  });

  renderWorkshops(null);
}

/* ---------- 10. Booking ---------- */
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  const workshopSelect = document.getElementById("bookingWorkshop");
  const dateInput = document.getElementById("bookingDate");
  const plate = document.getElementById("vehicleNumber");

  getAllWorkshops().forEach((w) => {
    const option = document.createElement("option");
    option.textContent = w.name;
    workshopSelect.appendChild(option);
  });

  dateInput.min = new Date().toISOString().split("T")[0];
  plate.addEventListener("input", () => (plate.value = plate.value.toUpperCase()));

  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const bookings = getData("bookings");
    const id = 1001 + bookings.length;

    bookings.push({
      id: id,
      workshop: workshopSelect.value,
      service: document.getElementById("bookingService").value,
      mode: document.getElementById("serviceMode").value,
      vehicleType: document.getElementById("vehicleType").value,
      vehicleBrand: document.getElementById("vehicleBrand").value.trim(),
      vehicleModel: document.getElementById("vehicleModel").value.trim(),
      vehicleNumber: plate.value.trim(),
      fuelType: document.getElementById("fuelType").value,
      date: dateInput.value,
      status: "Confirmed"
    });

    saveData("bookings", bookings);
    bookingForm.reset();
    RT.msg("Booking confirmed", "Your Booking ID is " + id + ". Use it in Track Booking to see the status.", "success", { actions: '<button type="button" class="btn btn-primary msg-ok">Done</button><button type="button" class="btn btn-dark" data-popup="track">Track booking</button>' });
  });
}

/* ---------- 11. Track Booking / Store Order Status ---------- */
const statusForm = document.getElementById("statusForm");

if (statusForm) {
  statusForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const id = parseInt(document.getElementById("bookingId").value, 10);
    const b = getData("bookings").find((item) => item.id === id);
    const o = getData("orders").find((item) => item.id === id);
    const result = document.getElementById("bookingDetails");

    if (b) {
      result.innerHTML = `
      <div class="result-box">
        <span class="status-badge">${b.status}</span>
        <p><b>Booking ID:</b> ${b.id}</p>
        <p><b>Workshop:</b> ${escHtml(b.workshop)}</p>
        <p><b>Service:</b> ${b.service} (${b.mode})</p>
        <p><b>Vehicle:</b> ${escHtml(b.vehicleBrand)} ${escHtml(b.vehicleModel)} - ${b.vehicleType}, ${b.fuelType}</p>
        <p><b>Vehicle number:</b> ${escHtml(b.vehicleNumber)}</p>
        <p><b>Date:</b> ${b.date}</p>
      </div>`;
    } else if (o) {
      result.innerHTML = `
      <div class="result-box">
        <span class="status-badge">${o.status}</span>
        <p><b>Order ID:</b> ${o.id}</p>
        <p><b>Items:</b> ${o.items.map((i) => escHtml(i.name) + " x" + i.qty).join(", ")}</p>
        <p><b>Total:</b> \u20B9${Number(o.total).toLocaleString("en-IN")} (${escHtml(o.payment)})</p>
        <p><b>Deliver to:</b> ${escHtml(o.address)} - ${escHtml(o.pin)}</p>
        <p><b>Placed on:</b> ${o.date}</p>
      </div>`;
    } else {
      result.innerHTML = '<p class="form-message error">No booking or order found with ID ' + id + ".</p>";
    }
  });
}
