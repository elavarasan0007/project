/* ==========================================================
   Road Titans - Spare Parts Store (frontend demo, localStorage)
   Row format: [name, category, brand, price in INR, MRP in INR, fits]
   Categories: t = Tyres, i = Important Parts, p = Spare Parts,
               o = Oils & Lubricants, f = Petrol & Fuel
   ========================================================== */
(function () {
  const RUPEE = "\u20B9";
  const money = (n) => RUPEE + Number(n).toLocaleString("en-IN");

  const CATS = { all: "All Items", t: "Tyres", i: "Important Parts", p: "Spare Parts", o: "Oils & Lubricants", f: "Petrol & Fuel" };
  const CAT_IMG = { t: "images/store/tyre.svg", i: "images/services/battery.svg", p: "images/store/parts.svg", o: "images/services/oil.svg", f: "images/services/fuel.svg" };
  const CAT_DESC = {
    t: "Check the size printed on your current tyre sidewall before ordering. Fitting and balancing are available at partner workshops.",
    i: "A safety and reliability part. Ask a partner workshop to fit it for you.",
    p: "Quality replacement part for everyday repairs and upkeep.",
    o: "Use the grade recommended in your vehicle owner manual.",
    f: "Delivered in an approved fuel can by our roadside team. Final bill follows the pump rate on the day."
  };
  const VEHICLES = {
    car: { label: "Car Parts", img: "images/store/car.svg", fit: "Fits most petrol and diesel cars" },
    bike: { label: "Bike Parts", img: "images/store/bike.svg", fit: "Fits most 100 to 150 cc bikes and scooters" },
    auto: { label: "Auto Parts", img: "images/store/auto.svg", fit: "Fits most three-wheeler autos" }
  };

  const DATA = {
    car: [
      ["Petrol 5 L Can Delivery", "f", "Road Titans Fuel", 510, 510, "All petrol cars"],
      ["Petrol 10 L Can Delivery", "f", "Road Titans Fuel", 1010, 1010, "All petrol cars"],
      ["Diesel 10 L Can Delivery", "f", "Road Titans Fuel", 930, 930, "All diesel cars"],
      ["Petrol System Cleaner 300 ml", "f", "Bosch", 349, 399, "Petrol cars"],
      ["Diesel Injector Cleaner 300 ml", "f", "Bosch", 399, 449, "Diesel cars"],
      ["Engine Oil 5W-30 Synthetic 3.5 L", "o", "Castrol Magnatec", 2450, 2800, "Petrol cars"],
      ["Engine Oil 5W-40 Synthetic 3.5 L", "o", "Shell Helix", 2899, 3300, "Petrol and diesel cars"],
      ["Diesel Engine Oil 15W-40 3.5 L", "o", "Servo", 1650, 1850, "Diesel cars"],
      ["Coolant Concentrate 1 L", "o", "Prestone", 320, 360],
      ["Brake Fluid DOT 4 500 ml", "o", "Bosch", 245, 285],
      ["Gear Oil 80W-90 1 L", "o", "Castrol", 430, 480, "Manual gearbox cars"],
      ["Power Steering Fluid 1 L", "o", "Motul", 390, 440],
      ["Wiper Blade Pair", "p", "Bosch", 540, 650],
      ["Headlight Bulb H4 (Pair)", "p", "Philips", 480, 560],
      ["Side Mirror (Left or Right)", "p", "Uno Minda", 1150, 1350],
      ["Cabin AC Filter", "p", "Mann", 450, 520],
      ["Air Filter", "p", "Bosch", 520, 610],
      ["Oil Filter", "p", "Bosch", 260, 300],
      ["Fuel Filter", "p", "Bosch", 610, 700],
      ["Horn Set (Pair)", "p", "Uno Minda", 780, 900],
      ["Tail Lamp Assembly", "p", "Uno Minda", 1850, 2150],
      ["Car Battery 12V 35 Ah", "i", "Exide", 4950, 5600, "Hatchbacks and small sedans"],
      ["Brake Pad Set (Front)", "i", "Bosch", 1890, 2200],
      ["Clutch Plate and Cover Set", "i", "Valeo", 3650, 4200, "Manual gearbox cars"],
      ["Timing Belt Kit", "i", "Gates", 2950, 3400],
      ["Spark Plug Set of 4", "i", "NGK", 780, 900, "Petrol cars"],
      ["Tyre 165/80 R14 Tubeless", "t", "MRF", 3950, 4400],
      ["Front Shock Absorber (Each)", "i", "Gabriel", 2650, 3050],
      ["Radiator Assembly", "i", "Valeo", 5400, 6200],
      ["Ignition Coil", "i", "Bosch", 1950, 2250, "Petrol cars"],
      ["Alternator", "i", "Bosch", 6500, 7400],
      ["Tyre 155/65 R13 Tubeless", "t", "MRF", 3250, 3600, "Small hatchbacks"],
      ["Tyre 175/65 R14 Tubeless", "t", "Apollo", 4350, 4900, "Hatchbacks and compact sedans"],
      ["Tyre 185/65 R15 Tubeless", "t", "CEAT", 4850, 5400, "Sedans and compact SUVs"],
      ["Tyre 195/55 R16 Tubeless", "t", "Michelin", 7600, 8500, "Sedans and premium hatchbacks"],
      ["Tyre Puncture Repair Kit", "t", "Bosch", 399, 460],
      ["12V Tyre Inflator", "t", "Bosch", 1250, 1450]
    ],
    bike: [
      ["Petrol 2 L Can Delivery", "f", "Road Titans Fuel", 205, 205, "All petrol bikes and scooters"],
      ["Petrol 5 L Can Delivery", "f", "Road Titans Fuel", 510, 510, "All petrol bikes and scooters"],
      ["Carburettor and Injector Cleaner 100 ml", "f", "Bosch", 185, 215],
      ["Engine Oil 4T 10W-30 900 ml", "o", "Castrol Activ", 460, 520, "Most 100 to 150 cc bikes"],
      ["Engine Oil 20W-50 1 L", "o", "Motul 3000", 520, 590, "Commuter and cruiser bikes"],
      ["Engine Oil 10W-40 1 L", "o", "Shell Advance", 560, 640],
      ["Scooter Gear Oil 120 ml", "o", "Castrol Scooter", 95, 110, "Automatic scooters"],
      ["Chain Lube Spray 150 ml", "o", "Motul", 285, 330],
      ["Brake Fluid DOT 3 100 ml", "o", "Servo", 75, 90],
      ["Fork Oil 500 ml", "o", "Motul", 380, 440],
      ["Air Filter", "p", "Hiflofiltro", 220, 260],
      ["Rear View Mirror (Pair)", "p", "Uno Minda", 380, 450],
      ["LED Headlight Bulb", "p", "Philips", 450, 540],
      ["Indicator Set (4 Pcs)", "p", "Uno Minda", 320, 380],
      ["Handle Grip Pair", "p", "Rolex", 250, 300],
      ["Clutch Lever", "p", "Rolex", 140, 170],
      ["Brake Lever", "p", "Rolex", 150, 180],
      ["Speedometer Cable", "p", "Uno Minda", 160, 190],
      ["Tail Light Assembly", "p", "Uno Minda", 520, 610],
      ["Side Stand", "p", "Rolex", 280, 330],
      ["Bike Battery 12V 5 Ah", "i", "Exide", 1350, 1550],
      ["Spark Plug", "i", "NGK", 190, 220],
      ["Brake Shoe Set", "i", "Rolex", 320, 380, "Drum brake bikes"],
      ["Disc Brake Pad (Front)", "i", "Rolex", 420, 500, "Disc brake bikes"],
      ["Clutch Plate Set", "i", "Rolex", 780, 900],
      ["Chain and Sprocket Kit", "i", "TVS", 1550, 1800],
      ["Tyre 90/90-17 Tubeless", "t", "MRF", 2100, 2400],
      ["Tyre Tube", "t", "MRF", 350, 400],
      ["Piston Kit", "i", "Bajaj Genuine", 1450, 1700],
      ["Regulator Rectifier", "i", "Uno Minda", 780, 900],
      ["Tyre 2.75-18 Front (Tube Type)", "t", "CEAT", 1450, 1650, "Commuter bikes"],
      ["Tyre 100/90-17 Rear Tubeless", "t", "TVS Eurogrip", 2650, 3000, "125 to 160 cc bikes"],
      ["Tyre 110/80-17 Tubeless", "t", "Apollo", 3250, 3700, "Sports and 150 to 200 cc bikes"],
      ["Scooter Tyre 90/100-10 Tubeless", "t", "MRF", 1350, 1550, "Automatic scooters"],
      ["Tubeless Puncture Repair Kit", "t", "Motul", 249, 290],
      ["Tubeless Tyre Sealant 250 ml", "t", "Motul", 320, 380],
      ["Mini Air Pump 12V", "t", "Bosch", 650, 760]
    ],
    auto: [
      ["Petrol 5 L Can Delivery", "f", "Road Titans Fuel", 510, 510, "Petrol autos"],
      ["Diesel 5 L Can Delivery", "f", "Road Titans Fuel", 465, 465, "Diesel autos"],
      ["Diesel 10 L Can Delivery", "f", "Road Titans Fuel", 925, 925, "Diesel autos"],
      ["Fuel Additive 250 ml", "f", "Bosch", 299, 349],
      ["Engine Oil 20W-40 4T 1 L", "o", "Servo", 480, 540, "Petrol and CNG autos"],
      ["Diesel Engine Oil 15W-40 3 L", "o", "Castrol CRB", 1150, 1300, "Diesel autos"],
      ["Gear Oil EP 90 1 L", "o", "Servo", 330, 370],
      ["Brake Fluid DOT 3 100 ml", "o", "Servo", 70, 80],
      ["Multipurpose Grease 500 g", "o", "Servo", 260, 300],
      ["Coolant 1 L", "o", "Prestone", 260, 295],
      ["Headlight Assembly", "p", "Uno Minda", 780, 900],
      ["Rear View Mirror", "p", "Uno Minda", 220, 260],
      ["Clutch Cable", "p", "Rolex", 190, 220],
      ["Accelerator Cable", "p", "Rolex", 160, 190],
      ["Air Filter", "p", "Hiflofiltro", 260, 300],
      ["Fuel Filter", "p", "Bosch", 180, 210],
      ["Tail Lamp", "p", "Uno Minda", 420, 490],
      ["Horn", "p", "Uno Minda", 380, 440],
      ["Silencer Assembly", "p", "Bajaj Genuine", 1450, 1700],
      ["Passenger Seat Cover", "p", "Rolex", 1150, 1350],
      ["Auto Battery 12V 32 Ah", "i", "Amaron", 3950, 4500],
      ["Brake Shoe Set", "i", "Rolex", 560, 650],
      ["Clutch Plate Set", "i", "Rolex", 1150, 1350],
      ["Spark Plug", "i", "NGK", 160, 190, "Petrol and CNG autos"],
      ["Tyre 4.00-8 4PR", "t", "MRF", 2150, 2450],
      ["Tyre Tube 4.00-8", "t", "MRF", 380, 430],
      ["Piston Kit", "i", "Bajaj Genuine", 1950, 2250],
      ["Carburettor", "i", "Bajaj Genuine", 2450, 2800, "Petrol autos"],
      ["Starter Motor", "i", "Bosch", 2950, 3400],
      ["Front Shock Absorber", "i", "Gabriel", 1150, 1350],
      ["Tyre 4.50-10 6PR (Cargo Auto)", "t", "MRF", 2850, 3250, "Cargo autos"],
      ["Tyre 4.00-8 6PR Heavy Duty", "t", "CEAT", 2450, 2800, "Passenger autos"],
      ["Tyre Tube 4.50-10", "t", "MRF", 460, 520, "Cargo autos"],
      ["Tubeless Puncture Repair Kit", "t", "Motul", 299, 350],
      ["Spare Wheel Rim 8 inch", "t", "Rolex", 1250, 1450]
    ]
  };

  const PRODUCTS = [];
  Object.keys(DATA).forEach((v) =>
    DATA[v].forEach((r, i) =>
      PRODUCTS.push({ id: v + "-" + i, v: v, name: r[0], c: r[1], brand: r[2], price: r[3], mrp: r[4], fit: r[5] || VEHICLES[v].fit, order: i })
    )
  );
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const off = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

  /* ---------- State ---------- */
  const wanted = new URLSearchParams(location.search).get("v");
  const state = { v: VEHICLES[wanted] ? wanted : "car", c: "all", q: "", sort: "pop", saved: false };

  const getCart = () => getData("cart");
  const getWish = () => getData("wishlist");

  function toast(text) {
    let t = document.getElementById("toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Rendering: vehicles, chips, products ---------- */
  function renderPicker() {
    document.getElementById("vehPicker").innerHTML = Object.keys(VEHICLES)
      .map((v) => {
        const n = PRODUCTS.filter((p) => p.v === v).length;
        return `<button type="button" class="veh-tab ${v === state.v ? "active" : ""}" data-v="${v}" style="--img:url('${VEHICLES[v].img}')">
          <span><b>${VEHICLES[v].label}</b><small>${n} items</small></span></button>`;
      })
      .join("");
  }

  function visibleProducts() {
    const wish = getWish();
    let list = PRODUCTS.filter((p) => p.v === state.v);
    if (state.c !== "all") list = list.filter((p) => p.c === state.c);
    if (state.saved) list = list.filter((p) => wish.includes(p.id));
    if (state.q) {
      const q = state.q.toLowerCase();
      list = list.filter((p) => (p.name + " " + p.brand + " " + p.fit + " " + CATS[p.c]).toLowerCase().includes(q));
    }
    const sorts = {
      pop: (a, b) => a.order - b.order,
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      off: (a, b) => off(b) - off(a),
      name: (a, b) => a.name.localeCompare(b.name)
    };
    return list.sort(sorts[state.sort]);
  }

  function renderChips() {
    const inVehicle = PRODUCTS.filter((p) => p.v === state.v);
    let html = Object.keys(CATS)
      .map((k) => {
        const n = k === "all" ? inVehicle.length : inVehicle.filter((p) => p.c === k).length;
        return `<button type="button" class="chip ${!state.saved && k === state.c ? "active" : ""}" data-c="${k}">${CATS[k]} (${n})</button>`;
      })
      .join("");
    html += `<button type="button" class="chip ${state.saved ? "active" : ""}" data-saved="1">&#9829; Saved (${getWish().length})</button>`;
    document.getElementById("catChips").innerHTML = html;
  }

  function renderProducts() {
    const list = visibleProducts();
    const wish = getWish();
    document.getElementById("storeCount").textContent = list.length + " products in " + VEHICLES[state.v].label.toLowerCase();
    document.getElementById("productGrid").innerHTML = list.length
      ? list
          .map(
            (p) => `
      <article class="product-card" data-id="${p.id}">
        <div class="p-img" style="background-image:url('${CAT_IMG[p.c]}')">
          <span class="p-tag">${CATS[p.c]}</span>
          <button type="button" class="p-wish ${wish.includes(p.id) ? "on" : ""}" data-act="wish" aria-label="Save item">&#9829;</button>
        </div>
        <div class="p-body">
          <small>${p.brand}</small>
          <h3>${p.name}</h3>
          <p class="p-fit">${p.fit}</p>
          <div class="p-price"><b>${money(p.price)}</b>${p.mrp > p.price ? `<s>${money(p.mrp)}</s><span>${off(p)}% off</span>` : ""}</div>
          <div class="p-actions">
            <button type="button" class="btn btn-dark" data-act="view">Details</button>
            <button type="button" class="btn btn-primary" data-act="add">Add</button>
          </div>
        </div>
      </article>`
          )
          .join("")
      : '<p class="muted">No products match. Try another category or search.</p>';
  }

  function renderAll() {
    renderPicker();
    renderChips();
    renderProducts();
  }

  /* ---------- Cart ---------- */
  function totals(cart) {
    const sub = cart.reduce((s, it) => s + byId(it.id).price * it.qty, 0);
    const code = localStorage.getItem("coupon") || "";
    let disc = 0;
    if (code === "ROAD10") disc = Math.min(Math.round(sub * 0.1), 500);
    if (code === "FIRST50" && sub >= 500) disc = 50;
    const delivery = sub === 0 || sub - disc >= 999 ? 0 : 49;
    return { sub: sub, disc: disc, delivery: delivery, total: sub - disc + delivery, code: code };
  }

  function addToCart(id, qty) {
    const cart = getCart();
    const line = cart.find((c) => c.id === id);
    if (line) line.qty += qty || 1;
    else cart.push({ id: id, qty: qty || 1 });
    saveData("cart", cart);
    renderCart();
    toast(byId(id).name + " added to cart");
  }

  function renderCart() {
    const cart = getCart();
    const t = totals(cart);
    document.getElementById("cartCount").textContent = cart.reduce((s, c) => s + c.qty, 0);
    document.getElementById("cartItems").innerHTML = cart.length
      ? cart
          .map((c) => {
            const p = byId(c.id);
            return `<div class="cart-line">
              <div class="cart-thumb" style="background-image:url('${CAT_IMG[p.c]}')"></div>
              <div class="cart-info"><b>${p.name}</b><small>${VEHICLES[p.v].label} | ${p.brand}</small><span>${money(p.price)}</span></div>
              <div class="qty">
                <button type="button" data-act="dec" data-id="${p.id}" aria-label="Less">-</button>
                <span>${c.qty}</span>
                <button type="button" data-act="inc" data-id="${p.id}" aria-label="More">+</button>
              </div>
              <button type="button" class="cart-remove" data-act="rm" data-id="${p.id}" aria-label="Remove">&times;</button>
            </div>`;
          })
          .join("")
      : '<p class="muted cart-empty">Your cart is empty. Add parts, oils or fuel to begin.</p>';

    document.getElementById("cartFoot").innerHTML = cart.length
      ? `<div class="coupon">
           <input id="couponInput" placeholder="Coupon: ROAD10 or FIRST50" value="${t.code}">
           <button type="button" class="btn btn-dark" id="applyCoupon">Apply</button>
         </div>
         <div class="sum-row"><span>Subtotal</span><span>${money(t.sub)}</span></div>
         <div class="sum-row"><span>Coupon discount</span><span>- ${money(t.disc)}</span></div>
         <div class="sum-row"><span>Delivery (free above ${money(999)})</span><span>${t.delivery ? money(t.delivery) : "Free"}</span></div>
         <div class="sum-row total"><span>Total (incl. GST)</span><span>${money(t.total)}</span></div>
         <button type="button" class="btn btn-primary full" id="goCheckout">Checkout</button>`
      : "";
  }

  function openDrawer(open) {
    document.getElementById("cartDrawer").classList.toggle("open", open);
    document.getElementById("drawerOverlay").classList.toggle("open", open);
  }

  /* ---------- Popups: product details, checkout, part request ---------- */
  RT.addModal("product", '<div id="productBody"></div>', false);
  RT.addModal("checkout", '<div id="checkoutBody"></div>', true);
  RT.addModal(
    "partRequest",
    `<span class="eyebrow">Part enquiry</span>
     <h1>Request a part</h1>
     <p class="muted">Tell us what you need and we will call you back with price and availability in &#8377;.</p>
     <form id="partForm">
       <div class="form-row">
         <label>Vehicle
           <select id="reqVehicle" required><option>Car</option><option>Bike</option><option>Auto</option></select>
         </label>
         <label>Brand and model
           <input id="reqModel" required placeholder="e.g. Hyundai i10">
         </label>
       </div>
       <label>Part needed
         <input id="reqPart" required placeholder="e.g. Left headlight">
       </label>
       <div class="form-row">
         <label>Your name<input id="reqName" required placeholder="Your name"></label>
         <label>Phone number<input id="reqPhone" type="tel" required placeholder="Phone number"></label>
       </div>
       <label>Extra details (optional)
         <textarea id="reqNotes" placeholder="Year, variant, part number..."></textarea>
       </label>
       <button class="btn btn-primary full" type="submit">Send Request</button>
       <p id="partMessage" class="form-message"></p>
     </form>`,
    false
  );

  function openProduct(id) {
    const p = byId(id);
    document.getElementById("productBody").innerHTML = `
      <div class="pv-img" style="background-image:url('${CAT_IMG[p.c]}')"></div>
      <span class="eyebrow">${CATS[p.c]} | ${VEHICLES[p.v].label}</span>
      <h2 class="pv-title">${p.name}</h2>
      <p class="muted">Brand: ${p.brand}</p>
      <p>${CAT_DESC[p.c]}</p>
      <p class="muted">Fits: ${p.fit}. Please confirm your model before ordering.</p>
      <div class="p-price big"><b>${money(p.price)}</b>${p.mrp > p.price ? `<s>${money(p.mrp)}</s><span>${off(p)}% off</span>` : ""}</div>
      <div class="p-actions">
        <button type="button" class="btn btn-primary" id="pvAdd" data-id="${p.id}">Add to cart</button>
        ${p.c === "f" ? "" : '<button type="button" class="btn btn-dark" data-popup="booking">Book fitting</button>'}
      </div>`;
    RT.open("product");
  }

  function openCheckout() {
    const cart = getCart();
    if (!cart.length) return toast("Your cart is empty");
    const t = totals(cart);
    const user = JSON.parse(localStorage.getItem("currentUser") || "null") || {};
    openDrawer(false);
    document.getElementById("checkoutBody").innerHTML = `
      <span class="eyebrow">Secure checkout</span>
      <h1>Delivery details</h1>
      <p class="muted">${cart.length} item(s) | Total ${money(t.total)}</p>
      <form id="checkoutForm">
        <div class="form-row">
          <label>Full name<input id="coName" required value="${escHtml(user.name || "")}" placeholder="Your name"></label>
          <label>Phone number<input id="coPhone" type="tel" required value="${escHtml(user.phone || "")}" placeholder="Phone number"></label>
        </div>
        <label>Delivery address
          <textarea id="coAddress" required placeholder="House, street, area, city"></textarea>
        </label>
        <div class="form-row">
          <label>Pincode<input id="coPin" required pattern="[0-9]{6}" title="6 digit pincode" placeholder="600001"></label>
          <label>Payment
            <select id="coPay"><option>Cash on delivery</option><option>UPI on delivery</option><option>Card on delivery</option></select>
          </label>
        </div>
        <button class="btn btn-primary full" type="submit">Place Order | ${money(t.total)}</button>
        <p id="checkoutMessage" class="form-message"></p>
      </form>`;
    RT.open("checkout");
  }

  function receiptHtml(o) {
    const rows = o.items.map((i) => `<tr><td>${escHtml(i.name)}</td><td>${i.qty}</td><td>${money(i.price * i.qty)}</td></tr>`).join("");
    return `<h2>Road Titans - Order #${o.id}</h2><p>${o.date} | ${escHtml(o.payment)}</p>
      <p>${escHtml(o.name)}, ${escHtml(o.phone)}<br>${escHtml(o.address)} - ${escHtml(o.pin)}</p>
      <table width="100%" border="1" cellspacing="0" cellpadding="6"><tr><th align="left">Item</th><th>Qty</th><th>Amount</th></tr>${rows}</table>
      <p>Subtotal ${money(o.sub)} | Discount ${money(o.disc)} | Delivery ${money(o.delivery)}</p>
      <h3>Total paid on delivery: ${money(o.total)} (incl. GST)</h3>`;
  }

  function placeOrder() {
    const cart = getCart();
    const t = totals(cart);
    const orders = getData("orders");
    const order = {
      id: 5001 + orders.length,
      date: new Date().toLocaleString("en-IN"),
      name: document.getElementById("coName").value.trim(),
      phone: document.getElementById("coPhone").value.trim(),
      address: document.getElementById("coAddress").value.trim(),
      pin: document.getElementById("coPin").value.trim(),
      payment: document.getElementById("coPay").value,
      items: cart.map((c) => ({ name: byId(c.id).name, qty: c.qty, price: byId(c.id).price })),
      sub: t.sub, disc: t.disc, delivery: t.delivery, total: t.total,
      status: "Order placed"
    };
    orders.push(order);
    saveData("orders", orders);
    saveData("cart", []);
    localStorage.removeItem("coupon");
    renderCart();
    document.getElementById("checkoutBody").innerHTML = `
      <span class="eyebrow">Thank you</span>
      <h1>Order placed</h1>
      <p>Your Order ID is <b>${order.id}</b>. Pay ${money(order.total)} on delivery. Use the ID in Track Booking to see your order.</p>
      <div class="p-actions">
        <button type="button" class="btn btn-primary" id="printReceipt">Print receipt</button>
        <button type="button" class="btn btn-dark" data-popup="track">Track order</button>
      </div>`;
    document.getElementById("printReceipt").onclick = function () {
      const w = window.open("", "_blank", "width=720,height=820");
      if (!w) return toast("Please allow popups to print");
      w.document.write("<html><head><title>Receipt " + order.id + '</title></head><body style="font-family:Arial,sans-serif">' + receiptHtml(order) + "</body></html>");
      w.document.close();
      w.focus();
      w.print();
    };
  }

  /* ---------- Events ---------- */
  document.getElementById("vehPicker").addEventListener("click", (e) => {
    const b = e.target.closest("[data-v]");
    if (!b) return;
    state.v = b.dataset.v;
    state.c = "all";
    state.saved = false;
    renderAll();
  });

  document.getElementById("catChips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    if (b.dataset.saved) state.saved = !state.saved;
    else {
      state.c = b.dataset.c;
      state.saved = false;
    }
    renderChips();
    renderProducts();
  });

  document.getElementById("storeSearch").addEventListener("input", (e) => {
    state.q = e.target.value.trim();
    renderProducts();
  });
  document.getElementById("storeSort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.getElementById("productGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const id = b.closest(".product-card").dataset.id;
    if (b.dataset.act === "add") addToCart(id, 1);
    if (b.dataset.act === "view") openProduct(id);
    if (b.dataset.act === "wish") {
      let wish = getWish();
      wish = wish.includes(id) ? wish.filter((w) => w !== id) : wish.concat(id);
      saveData("wishlist", wish);
      renderChips();
      renderProducts();
    }
  });

  /* cart drawer markup */
  const drawerWrap = document.createElement("div");
  drawerWrap.innerHTML = `
    <div class="drawer-overlay" id="drawerOverlay"></div>
    <aside class="drawer" id="cartDrawer" aria-label="Shopping cart">
      <div class="drawer-head"><h2>Your cart</h2><button class="drawer-close" id="drawerClose" type="button" aria-label="Close cart">&times;</button></div>
      <div class="drawer-items" id="cartItems"></div>
      <div class="drawer-foot" id="cartFoot"></div>
    </aside>`;
  document.body.appendChild(drawerWrap);

  document.getElementById("cartFab").addEventListener("click", () => openDrawer(true));
  document.getElementById("drawerClose").addEventListener("click", () => openDrawer(false));
  document.getElementById("drawerOverlay").addEventListener("click", () => openDrawer(false));
  document.getElementById("requestPart").addEventListener("click", () => RT.open("partRequest"));

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act],#applyCoupon,#goCheckout,#pvAdd");
    if (!b) return;
    if (b.id === "goCheckout") return openCheckout();
    if (b.id === "pvAdd") {
      addToCart(b.dataset.id, 1);
      return RT.close();
    }
    if (b.id === "applyCoupon") {
      const code = document.getElementById("couponInput").value.trim().toUpperCase();
      if (code === "ROAD10" || code === "FIRST50") {
        localStorage.setItem("coupon", code);
        toast("Coupon " + code + " applied");
      } else {
        localStorage.removeItem("coupon");
        toast("Invalid coupon code");
      }
      return renderCart();
    }
    const id = b.dataset.id;
    if (!id || !b.closest("#cartItems")) return;
    let cart = getCart();
    const line = cart.find((c) => c.id === id);
    if (b.dataset.act === "inc") line.qty += 1;
    if (b.dataset.act === "dec") line.qty -= 1;
    if (b.dataset.act === "rm") line.qty = 0;
    cart = cart.filter((c) => c.qty > 0);
    saveData("cart", cart);
    renderCart();
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "checkoutForm") {
      e.preventDefault();
      placeOrder();
    }
    if (e.target.id === "partForm") {
      e.preventDefault();
      const list = getData("partRequests");
      list.push({
        id: 9001 + list.length,
        vehicle: document.getElementById("reqVehicle").value,
        model: document.getElementById("reqModel").value.trim(),
        part: document.getElementById("reqPart").value.trim(),
        name: document.getElementById("reqName").value.trim(),
        phone: document.getElementById("reqPhone").value.trim(),
        notes: document.getElementById("reqNotes").value.trim()
      });
      saveData("partRequests", list);
      e.target.reset();
      RT.msg("Request sent", "Reference number " + (9000 + list.length) + ". We will call you soon with price and availability.", "success");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") openDrawer(false);
  });

  renderAll();
  renderCart();
})();
