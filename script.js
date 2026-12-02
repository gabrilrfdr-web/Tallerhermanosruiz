/* ==========================================================
   TALLER HERMANOS RUIZ
   Configura aquí los datos reales del negocio y el catálogo.
   Este sitio utiliza únicamente JavaScript nativo.
   ========================================================== */

const BUSINESS_CONFIG = {
  WHATSAPP_NUMBER: "",

  LOCATION_ADDRESS: "XGGP+372 Taller Hermanos Ruiz, La Arena, Herrera, Panamá",

  MAPS_DIRECTIONS_URL: "https://maps.app.goo.gl/rt23vi7rBwhJek2A9?g_st=ac"
};

// ==========================================================
// CATÁLOGO DE VEHÍCULOS
// Puedes agregar, modificar o eliminar vehículos.
// ==========================================================

const vehicles = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla SE",
    year: 2021,
    price: 15900,
    currency: "USD",
    description: "Sedán cómodo y eficiente, ideal para el día a día.",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=82",
    imageAlt: "Toyota Corolla de color gris"
  },
  {
    id: 2,
    brand: "Honda",
    model: "Civic Sport",
    year: 2020,
    price: 14750,
    currency: "USD",
    description: "Diseño deportivo, buen rendimiento y gran comodidad.",
    image: "https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?auto=format&fit=crop&w=1000&q=82",
    imageAlt: "Honda Civic de color oscuro"
  },
  {
    id: 3,
    brand: "Hyundai",
    model: "Tucson Limited",
    year: 2022,
    price: 21900,
    currency: "USD",
    description: "Espacio, versatilidad y comodidad para toda la familia.",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=82",
    imageAlt: "SUV Hyundai en carretera"
  },
  {
    id: 4,
    brand: "Nissan",
    model: "X-Trail Advance",
    year: 2021,
    price: 19800,
    currency: "USD",
    description: "Una SUV práctica para la ciudad y nuevas aventuras.",
    image: "https://images.unsplash.com/photo-1518306721680-9f4e6c8b3a8b?auto=format&fit=crop&w=1000&q=82",
    imageAlt: "Vehículo SUV de color blanco"
  },
  {
    id: 5,
    brand: "Kia",
    model: "Sportage EX",
    year: 2023,
    price: 23500,
    currency: "USD",
    description: "Estilo moderno con un interior pensado para disfrutar.",
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=82",
    imageAlt: "Kia Sportage de color gris"
  },
  {
    id: 6,
    brand: "Mazda",
    model: "CX-5 Touring",
    year: 2022,
    price: 22600,
    currency: "USD",
    description: "Acabados elegantes y una experiencia de manejo dinámica.",
    image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1000&q=82",
    imageAlt: "Mazda CX-5 de color rojo"
  }
];

// ==========================================================
// ELEMENTOS DEL HTML
// ==========================================================

const vehicleGrid = document.getElementById("vehicleGrid");
const vehicleCount = document.getElementById("vehicleCount");
const vehicleSearch = document.getElementById("vehicleSearch");
const brandFilter = document.getElementById("brandFilter");
const yearFilter = document.getElementById("yearFilter");
const emptyState = document.getElementById("emptyState");
const leadDialog = document.getElementById("leadDialog");
const leadForm = document.getElementById("leadForm");
const selectedVehicle = document.getElementById("selectedVehicle");
const formFeedback = document.getElementById("formFeedback");

let activeVehicle = null;

// ==========================================================
// FORMATEAR PRECIOS
// ==========================================================

function formatPrice(vehicle) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: vehicle.currency || "USD",
    maximumFractionDigits: 0
  }).format(vehicle.price);
}

// ==========================================================
// CREAR TARJETAS DE VEHÍCULOS
// ==========================================================

function createVehicleCard(vehicle, index) {
  const card = document.createElement("article");
  card.className = "vehicle-card";
  card.style.animationDelay = `${Math.min(index * 55, 330)}ms`;

  const imageWrap = document.createElement("div");
  imageWrap.className = "vehicle-image-wrap";

  const image = document.createElement("img");
  image.src = vehicle.image;
  image.alt = vehicle.imageAlt || `${vehicle.brand} ${vehicle.model}`;
  image.loading = "lazy";

  image.onerror = () => {
    image.removeAttribute("src");
    image.alt = "Fotografía no disponible";
    imageWrap.classList.add("image-unavailable");
  };

  const year = document.createElement("span");
  year.className = "vehicle-year";
  year.textContent = vehicle.year;

  imageWrap.append(image, year);

  const info = document.createElement("div");
  info.className = "vehicle-info";

  const brand = document.createElement("div");
  brand.className = "vehicle-make";
  brand.textContent = vehicle.brand;

  const title = document.createElement("h3");
  title.textContent = vehicle.model;

  const description = document.createElement("p");
  description.className = "vehicle-description";
  description.textContent = vehicle.description;

  const bottom = document.createElement("div");
  bottom.className = "vehicle-bottom";

  const priceWrap = document.createElement("div");

  const priceLabel = document.createElement("span");
  priceLabel.className = "vehicle-price-label";
  priceLabel.textContent = "PRECIO";

  const price = document.createElement("strong");
  price.className = "vehicle-price";
  price.textContent = formatPrice(vehicle);

  priceWrap.append(priceLabel, price);

  const contactButton = document.createElement("button");
  contactButton.type = "button";
  contactButton.className = "vehicle-cta";
  contactButton.innerHTML = 'Me interesa <span aria-hidden="true">↗</span>';

  contactButton.addEventListener("click", () => {
    openLeadForm(vehicle.id);
  });

  bottom.append(priceWrap, contactButton);
  info.append(brand, title, description, bottom);
  card.append(imageWrap, info);

  return card;
}

// ==========================================================
// MOSTRAR VEHÍCULOS Y APLICAR FILTROS
// ==========================================================

function renderVehicles() {
  const query = vehicleSearch.value.trim().toLocaleLowerCase("es");
  const selectedBrand = brandFilter.value;
  const selectedYear = yearFilter.value;

  const filtered = vehicles.filter((vehicle) => {
    const searchableText =
      `${vehicle.brand} ${vehicle.model} ${vehicle.year} ${vehicle.description}`
        .toLocaleLowerCase("es");

    const matchesSearch =
      !query || searchableText.includes(query);

    const matchesBrand =
      !selectedBrand || vehicle.brand === selectedBrand;

    const matchesYear =
      !selectedYear || String(vehicle.year) === selectedYear;

    return matchesSearch && matchesBrand && matchesYear;
  });

  vehicleGrid.replaceChildren(
    ...filtered.map(createVehicleCard)
  );

  vehicleCount.textContent = filtered.length;
  emptyState.hidden = filtered.length > 0;
  vehicleGrid.hidden = filtered.length === 0;
}

// ==========================================================
// GENERAR OPCIONES DE LOS FILTROS
// ==========================================================

function populateFilters() {
  const brands = [
    ...new Set(vehicles.map(vehicle => vehicle.brand))
  ].sort((a, b) => a.localeCompare(b, "es"));

  const years = [
    ...new Set(vehicles.map(vehicle => vehicle.year))
  ].sort((a, b) => b - a);

  brands.forEach((brand) => {
    const option = document.createElement("option");
    option.value = brand;
    option.textContent = brand;
    brandFilter.append(option);
  });

  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    yearFilter.append(option);
  });
}

// ==========================================================
// ABRIR FORMULARIO DEL VEHÍCULO
// ==========================================================

function openLeadForm(vehicleId) {
  activeVehicle = vehicles.find(
    vehicle => vehicle.id === vehicleId
  );

  if (!activeVehicle) return;

  selectedVehicle.replaceChildren();

  const image = document.createElement("img");
  image.src = activeVehicle.image;
  image.alt =
    activeVehicle.imageAlt ||
    `${activeVehicle.brand} ${activeVehicle.model}`;

  const details = document.createElement("div");

  const brand = document.createElement("small");
  brand.textContent = activeVehicle.brand;

  const model = document.createElement("strong");
  model.textContent = activeVehicle.model;

  const price = document.createElement("span");
  price.textContent =
    `${activeVehicle.year} · ${formatPrice(activeVehicle)}`;

  details.append(brand, model, price);
  selectedVehicle.append(image, details);

  leadForm.reset();
  formFeedback.textContent = "";

  if (typeof leadDialog.showModal === "function") {
    leadDialog.showModal();
    document.body.classList.add("dialog-open");
  } else {
    alert(
      "Tu navegador no admite el formulario emergente. Actualiza el navegador para continuar."
    );
  }
}

// ==========================================================
// CERRAR FORMULARIO
// ==========================================================

function closeLeadForm() {
  if (leadDialog.open) {
    leadDialog.close();
  }

  document.body.classList.remove("dialog-open");
}

// ==========================================================
// CREAR ENLACE DE WHATSAPP
// ==========================================================

function getWhatsAppUrl(message) {
  const number = String(
    BUSINESS_CONFIG.WHATSAPP_NUMBER || "507 63126152"
  ).replace(/\D/g, "");

  if (!/^\d{8,15}$/.test(number)) {
    alert(
      "Antes de usar WhatsApp, configura BUSINESS_CONFIG.WHATSAPP_NUMBER en script.js con el número real, incluyendo el código de país y sin espacios ni signos."
    );

    return null;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function openBusinessWhatsApp(message) {
  const url = getWhatsAppUrl(message);

  if (url) {
    window.location.href = url;
  }
}

// ==========================================================
// ENVIAR FORMULARIO CON INFORMACIÓN DEL VEHÍCULO
// ==========================================================

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.textContent = "";

  if (!activeVehicle) {
    formFeedback.textContent =
      "Selecciona un vehículo antes de enviar la consulta.";

    return;
  }

  if (!leadForm.reportValidity()) return;

  const formData = new FormData(leadForm);

  const customer = {
    nombre: String(formData.get("nombre")).trim(),
    apellido: String(formData.get("apellido")).trim(),
    telefono: String(formData.get("telefono")).trim(),
    correo: String(formData.get("correo")).trim(),
    cedula: String(formData.get("cedula")).trim()
  };

  const message = [
    "Hola, Taller Hermanos Ruiz. Estoy interesado en el siguiente vehículo:",
    "",
    `Vehículo: ${activeVehicle.brand} ${activeVehicle.model}`,
    `Año: ${activeVehicle.year}`,
    `Precio: ${formatPrice(activeVehicle)}`,
    "",
    "Mis datos personales son:",
    "",
    `Nombre: ${customer.nombre}`,
    `Apellido: ${customer.apellido}`,
    `Teléfono: ${customer.telefono}`,
    `Correo: ${customer.correo}`,
    `Cédula: ${customer.cedula}`,
    "",
    "Me gustaría recibir más información sobre este vehículo."
  ].join("\n");

  const url = getWhatsAppUrl(message);

  if (!url) return;

  // Los datos no se almacenan en la página.
  // Se transfieren al enlace que abre WhatsApp.
  window.location.href = url;
});

// ==========================================================
// CONFIGURAR UBICACIÓN Y MAPA
// ==========================================================

function configureLocation() {
  const address = String(
    BUSINESS_CONFIG.LOCATION_ADDRESS || ""
  ).trim();

  const addressElement =
    document.getElementById("businessAddress");

  const footerAddress =
    document.getElementById("footerAddress");

  const map = document.getElementById("businessMap");

  const placeholder =
    document.getElementById("mapPlaceholder");

  const directionsLink =
    document.getElementById("directionsLink");

  if (!address) {
    addressElement.textContent =
      "Dirección pendiente de configurar";

    footerAddress.textContent =
      "Dirección pendiente";

    placeholder.hidden = false;
    map.hidden = true;

    directionsLink.href = "#ubicacion";

    directionsLink.addEventListener("click", (event) => {
      event.preventDefault();

      alert(
        "Agrega la dirección real en BUSINESS_CONFIG.LOCATION_ADDRESS dentro de script.js para activar el mapa y las indicaciones."
      );
    });

    return;
  }

  addressElement.textContent = address;
  footerAddress.textContent = address;

  const encodedAddress = encodeURIComponent(address);

  map.src =
    `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

  map.hidden = false;
  placeholder.hidden = true;

  directionsLink.href =
    BUSINESS_CONFIG.MAPS_DIRECTIONS_URL ||
    `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
}

// ==========================================================
// CONFIGURAR BOTONES DE WHATSAPP
// ==========================================================

function configureWhatsAppLinks() {
  const links = [
    "contactWhatsApp",
    "floatingWhatsApp",
    "footerWhatsApp"
  ];

  const defaultMessage =
    "Hola, Taller Hermanos Ruiz. Me gustaría recibir más información.";

  links.forEach((id) => {
    const link = document.getElementById(id);

    link.addEventListener("click", (event) => {
      event.preventDefault();
      openBusinessWhatsApp(defaultMessage);
    });
  });
}

// ==========================================================
// MENÚ RESPONSIVE PARA CELULARES
// ==========================================================

function configureMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  toggle.addEventListener("click", () => {
    const isOpen =
      toggle.getAttribute("aria-expanded") === "true";

    toggle.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

    toggle.setAttribute(
      "aria-label",
      isOpen ? "Abrir menú" : "Cerrar menú"
    );

    nav.classList.toggle("is-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      nav.classList.remove("is-open");
    });
  });
}

// ==========================================================
// EVENTOS DE BÚSQUEDA Y FILTROS
// ==========================================================

vehicleSearch.addEventListener("input", renderVehicles);

brandFilter.addEventListener("change", renderVehicles);

yearFilter.addEventListener("change", renderVehicles);

document.getElementById("clearFilters")
  .addEventListener("click", () => {
    vehicleSearch.value = "";
    brandFilter.value = "";
    yearFilter.value = "";

    renderVehicles();
  });

// ==========================================================
// EVENTOS DEL FORMULARIO EMERGENTE
// ==========================================================

document.getElementById("closeDialog")
  .addEventListener("click", closeLeadForm);

leadDialog.addEventListener("click", (event) => {
  if (event.target === leadDialog) {
    closeLeadForm();
  }
});

leadDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
});

// ==========================================================
// INICIALIZAR LA PÁGINA
// ==========================================================

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

populateFilters();
renderVehicles();
configureLocation();
configureWhatsAppLinks();
configureMobileMenu();