(() => {
  "use strict";
  const albums = window.ALBUM_DATA || [],
    api =
      "https://api.github.com/repos/Sanskriti2371/birthday-surprise/contents/",
    raw =
      "https://raw.githubusercontent.com/Sanskriti2371/birthday-surprise/main/",
    ext = /\.(jpe?g|png|webp|gif|avif)$/i;
  let active = null,
    page = 0,
    overlay,
    viewer,
    counter,
    dots,
    heading,
    sub,
    lightbox;
  const captions = {
    traditional: [
      "Timeless grace ✨",
      "Elegance personified 🌸",
      "Desi vibes 💫",
      "Royal charm 👑",
    ],
    diva: [
      "Main character energy 👑",
      "Born to shine ✨",
      "Always the moment 💅",
      "Iconic as always 💖",
    ],
    together: [
      "Us, always 💕",
      "Better together 🥰",
      "Partners in crime 😈",
      "A thousand little moments ✨",
    ],
    bachpan: [
      "Where it all began 🧸",
      "Little wonders 🌈",
      "Innocent days 💫",
      "Tiny smiles, big dreams 💖",
    ],
  };
  const el = (t, c, s) => {
    let n = document.createElement(t);
    if (c) n.className = c;
    if (s !== undefined) n.textContent = s;
    return n;
  };
  async function load(a) {
    for (const folder of [a.folder, ...(a.folderAlternates || [])])
      try {
        let r = await fetch(
          api + folder.split("/").map(encodeURIComponent).join("/"),
        );
        if (!r.ok) continue;
        let files = await r.json();
        a.folderFound = folder;
        return files
          .filter((x) => x.type === "file" && ext.test(x.name))
          .sort((x, y) =>
            x.name.localeCompare(y.name, undefined, {
              numeric: true,
              sensitivity: "base",
            }),
          )
          .map((x) => ({
            name: x.name,
            src:
              raw +
              folder.split("/").map(encodeURIComponent).join("/") +
              "/" +
              encodeURIComponent(x.name),
          }));
      } catch (e) {
        console.warn(e);
      }
    a.missing = true;
    return [];
  }
  function cards() {
    let grid = document.querySelector(".album-cards-grid");
    if (!grid) return;
    grid.replaceChildren();
    albums.forEach((a, i) => {
      let b = el("button", "album-card");
      b.type = "button";
      b.style.animationDelay = i * 0.1 + "s";
      let cover = el("div", "album-card-image");
      if (a.photos[0]) {
        let im = el("img");
        im.src = a.photos[0].src;
        im.alt = a.title + " album cover";
        im.loading = "lazy";
        cover.append(im);
      } else cover.append(el("span", "album-empty-icon", "📷"));
      let info = el("div", "album-card-info");
      info.append(el("h3", "", a.title), el("p", "", a.subtitle));
      b.append(
        cover,
        el("span", "album-card-count", a.photos.length + " memories"),
        info,
      );
      b.onclick = () => open(a);
      grid.append(b);
    });
  }
  function setup() {
    overlay = el("div", "album-overlay");
    overlay.innerHTML =
      '<div class="album-overlay-bg"></div><header class="album-header"><div><h2 id="album-title"></h2><span id="album-subtitle" class="album-subtitle"></span></div><button class="album-close-btn" aria-label="Close album">×</button></header><div class="album-content"><button class="album-nav prev" aria-label="Previous photo">❮</button><div class="album-page"></div><button class="album-nav next" aria-label="Next photo">❯</button></div><footer class="album-footer"><span class="album-page-counter"></span><div class="album-page-dots"></div></footer>';
    document.body.append(overlay);
    viewer = overlay.querySelector(".album-page");
    counter = overlay.querySelector(".album-page-counter");
    dots = overlay.querySelector(".album-page-dots");
    heading = overlay.querySelector("#album-title");
    sub = overlay.querySelector("#album-subtitle");
    overlay.querySelector(".album-close-btn").onclick = close;
    overlay.querySelector(".prev").onclick = prev;
    overlay.querySelector(".next").onclick = next;
    lightbox = el("div", "album-lightbox");
    let img = el("img");
    img.alt = "Full-size memory";
    lightbox.append(img);
    lightbox.onclick = () => {
      lightbox.classList.remove("active");
      img.removeAttribute("src");
    };
    document.body.append(lightbox);
    document.addEventListener("keydown", (e) => {
      if (lightbox.classList.contains("active")) {
        if (e.key === "Escape") lightbox.click();
        return;
      }
      if (!active) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    });
    let sx = 0;
    overlay.addEventListener(
      "touchstart",
      (e) => (sx = e.changedTouches[0].clientX),
      { passive: true },
    );
    overlay.addEventListener(
      "touchend",
      (e) => {
        let dx = sx - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 45) dx > 0 ? next() : prev();
      },
      { passive: true },
    );
  }
  function open(a) {
    active = a;
    page = 0;
    overlay.dataset.theme = a.id;
    heading.textContent = a.title;
    sub.textContent = a.subtitle;
    dots.replaceChildren();
    a.photos.forEach((_, i) => {
      let d = el("button", "album-page-dot");
      d.type = "button";
      d.setAttribute("aria-label", "Go to photo " + (i + 1));
      d.onclick = () => show(i, i > page ? "right" : "left");
      dots.append(d);
    });
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
    show(0);
  }
  function close() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
    active = null;
  }
  function show(i, dir) {
    if (!active) return;
    page = i;
    viewer.className = "album-page" + (dir ? " flip-" + dir : "");
    viewer.replaceChildren();
    let p = active.photos[i];
    if (p) {
      let frame = el("div", "album-page-frame"),
        wrap = el("div", "album-page-image"),
        im = el("img");
      im.src = p.src;
      im.alt = active.title + " memory " + (i + 1);
      im.onclick = () => {
        lightbox.querySelector("img").src = p.src;
        lightbox.classList.add("active");
      };
      wrap.append(im);
      let c = captions[active.id] || [];
      frame.append(
        wrap,
        el(
          "p",
          "album-page-caption",
          c.length ? c[i % c.length] : "A memory to treasure ✨",
        ),
      );
      viewer.append(frame);
      if (active.photos[i + 1]) {
        let preload = new Image();
        preload.src = active.photos[i + 1].src;
      }
    } else {
      let empty = el("div", "album-empty-state");
      empty.append(
        el("div", "", "📂"),
        el("h3", "", "No photos found"),
        el(
          "p",
          "",
          "Please check that " +
            active.folder +
            " exists and contains image files.",
        ),
      );
      viewer.append(empty);
    }
    counter.textContent = i + 1 + " / " + active.photos.length;
    dots
      .querySelectorAll("button")
      .forEach((d, n) => d.classList.toggle("active", n === i));
    overlay.querySelector(".prev").disabled = i === 0 || !active.photos.length;
    overlay.querySelector(".next").disabled =
      i >= active.photos.length - 1 || !active.photos.length;
  }
  function next() {
    if (active && page < active.photos.length - 1) show(page + 1, "right");
  }
  function prev() {
    if (active && page > 0) show(page - 1, "left");
  }
  document.addEventListener("DOMContentLoaded", async () => {
    await Promise.all(albums.map(async (a) => (a.photos = await load(a))));
    cards();
    setup();
  });
})();
