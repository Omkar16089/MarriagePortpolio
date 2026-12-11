(() => {
  const data = window.WEDDING;
  if (!data) return;
  const couple = `${data.couple.firstName} & ${data.couple.secondName}`;
  const date = new Date(data.date);
  const dateCaps = data.dateLabel.toUpperCase();

  const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  ["brandNames","signatureNames","footerNames"].forEach(id => setText(id, couple));
  setText("heroNames", `${data.couple.firstName} & ${data.couple.secondName}`);
  setText("inviteNames", `${data.couple.firstName} & ${data.couple.secondName}`);
  setText("heroDate", data.dateLabel);
  setText("venueName", data.venue.name);
  setText("venueAddress", data.venue.address);
  setText("venueDateTime", `${data.dateLabel} · ${data.timeLabel}`);
  setText("inviteDate", dateCaps);
  setText("inviteTime", data.timeLabel);
  setText("inviteVenue", `${data.venue.name} · ${data.venue.city}`);
  document.getElementById("mapLink").href = data.venue.mapUrl;
  document.getElementById("rsvpLink").href = `https://wa.me/${data.whatsappNumber}?text=${encodeURIComponent(`We are excited to celebrate your wedding, ${couple}!`)}`;

  const eventGrid = document.getElementById("eventGrid");
  data.events.forEach(event => {
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML = `<div class="event-icon">${event.icon || "✦"}</div><p class="eyebrow">${event.date}</p><h3>${event.name}</h3><p class="event-time">${event.time}</p><p>${event.note || ""}</p>`;
    eventGrid.appendChild(card);
  });

  const preview = document.getElementById("galleryPreview");
  const modalGrid = document.getElementById("modalGrid");
  const imagePath = name => `assets/images/${name}`;
  data.gallery.forEach((name, index) => {
    const img = document.createElement("img");
    img.src = imagePath(name); img.alt = `Wedding photograph ${index + 1}`; img.loading = "lazy";
    img.addEventListener("error", () => { img.classList.add("missing"); img.alt = "Add your photo in assets/images"; });
    img.addEventListener("click", () => showPhoto(index));
    modalGrid.appendChild(img);
    if (index < 3) {
      const p = img.cloneNode();
      p.addEventListener("click", () => showPhoto(index));
      preview.appendChild(p);
    }
  });

  const modal = document.getElementById("galleryModal");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  let activePhoto = 0;
  function showPhoto(index) {
    activePhoto = (index + data.gallery.length) % data.gallery.length;
    lightboxImage.src = imagePath(data.gallery[activePhoto]);
    lightbox.classList.add("visible"); lightbox.setAttribute("aria-hidden", "false");
  }
  function closePhoto() { lightbox.classList.remove("visible"); lightbox.setAttribute("aria-hidden", "true"); }
  document.getElementById("openGallery").addEventListener("click", () => { modal.classList.add("visible"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("no-scroll"); });
  function closeGallery() { modal.classList.remove("visible"); modal.setAttribute("aria-hidden", "true"); document.body.classList.remove("no-scroll"); closePhoto(); }
  document.getElementById("closeGallery").addEventListener("click", closeGallery);
  document.getElementById("closeLightbox").addEventListener("click", closePhoto);
  document.getElementById("prevPhoto").addEventListener("click", () => showPhoto(activePhoto - 1));
  document.getElementById("nextPhoto").addEventListener("click", () => showPhoto(activePhoto + 1));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closePhoto(); closeGallery(); }
    if (e.key === "ArrowLeft" && lightbox.classList.contains("visible")) showPhoto(activePhoto - 1);
    if (e.key === "ArrowRight" && lightbox.classList.contains("visible")) showPhoto(activePhoto + 1);
  });

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  const countdown = () => {
    const diff = date.getTime() - Date.now();
    const values = diff <= 0 ? [0,0,0,0] : [
      Math.floor(diff / 86400000),
      Math.floor((diff % 86400000) / 3600000),
      Math.floor((diff % 3600000) / 60000),
      Math.floor((diff % 60000) / 1000)
    ];
    ["days","hours","minutes","seconds"].forEach((id,i) => setText(id, String(values[i]).padStart(2,"0")));
  };
  countdown(); setInterval(countdown, 1000);
})();
