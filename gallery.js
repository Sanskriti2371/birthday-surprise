(() => {
  "use strict";

  const defaultAlbums = [
    {
      id: "traditional",
      title: "Traditional",
      subtitle: "Elegance, smiles and beautiful moments",
      folder: "D/Traditional",
      photos: [
        "traditional-1.jpeg",
        "traditional-2.jpeg",
        "traditional-3.jpeg",
        "traditional-4.jpeg",
        "traditional-5.jpeg",
        "traditional-6.jpeg"
      ]
    },
    {
      id: "diva",
      title: "Diva",
      subtitle: "All the glam and attitude",
      folder: "D/Diva",
      photos: [
        "diva-1.jpeg",
        "diva-2.jpeg"
      ]
    },
    {
      id: "bachpan",
      title: "Bachpan",
      subtitle: "A little journey back in time",
      folder: "D/Bachpan",
      photos: [
        "bachpan-1.jpeg",
        "bachpan-2.jpeg",
        "bachpan-3.jpeg",
        "bachpan-4.jpeg",
        "bachpan-5.jpeg"
      ]
    },
    {
      id: "together",
      title: "Us Together",
      subtitle: "A thousand little moments, one beautiful story",
      folder: "D/Together",
      photos: [
        "together-1.jpeg",
        "together-2.jpeg",
        "together-3.jpeg",
        "together-4.jpeg",
        "together-5.jpeg"
      ]
    },
    {
      id: "dance",
      title: "Dance",
      subtitle: "Every move tells a story of pure joy",
      folder: "D/Dance",
      photos: [
        "dance-1.jpeg",
        "dance-2.jpeg",
        "dance-3.jpeg",
        "dance-4.jpeg",
        "dance-5.jpeg"
      ]
    }
  ];

  const rawData = Array.isArray(window.ALBUM_DATA) && window.ALBUM_DATA.length
    ? window.ALBUM_DATA
    : defaultAlbums;

  // Normalize photos into objects with name and src
  const albums = rawData.map((album) => {
    const folder = album.folder || `D/${album.id}`;
    const photoList = (album.photos || []).map((p) => {
      if (typeof p === "string") {
        return {
          name: p,
          src: `${folder}/${encodeURIComponent(p)}`
        };
      }
      return p;
    });
    return {
      ...album,
      folder,
      photos: photoList
    };
  });

  let active = null;
  let page = 0;
  let overlay, viewer, counter, dots, heading, sub, lightbox;

  const captions = {
    traditional: [
      "Timeless grace ✨",
      "Elegance personified 🌸",
      "Desi vibes 💫",
      "Royal charm 👑",
      "Classic beauty 🌺",
      "Simply stunning 💖"
    ],
    diva: [
      "Main character energy 👑",
      "Born to shine ✨",
      "She walked in and owned it 💅",
      "Iconic as always 💖"
    ],
    bachpan: [
      "Where it all began 🧸",
      "Little wonders 🌈",
      "Innocent days 💫",
      "Tiny smiles, big dreams 💖",
      "Pure magic 🌟"
    ],
    together: [
      "Us, always 💕",
      "Better together 🥰",
      "Partners in crime 😈",
      "A thousand little moments ✨",
      "Making unforgettable memories 📸"
    ],
    dance: [
      "Lost in the rhythm 💃",
      "Dancing queen 👑",
      "Feel the beat 🎵",
      "Grace in motion ✨",
      "Born to dance 🌟"
    ]
  };

  const el = (t, c, s) => {
    const n = document.createElement(t);
    if (c) n.className = c;
    if (s !== undefined) n.textContent = s;
    return n;
  };

  function setup() {
    overlay = el("div", "album-overlay");
    overlay.innerHTML =
      '<div class="album-overlay-bg"></div>' +
      '<header class="album-header">' +
        '<div>' +
          '<h2 id="album-title"></h2>' +
          '<span id="album-subtitle" class="album-subtitle"></span>' +
        '</div>' +
        '<button class="album-close-btn" type="button" aria-label="Close album">✕</button>' +
      '</header>' +
      '<div class="album-content">' +
        '<button class="album-nav prev" type="button" aria-label="Previous photo">❮</button>' +
        '<div class="album-page"></div>' +
        '<button class="album-nav next" type="button" aria-label="Next photo">❯</button>' +
      '</div>' +
      '<footer class="album-footer">' +
        '<span class="album-page-counter"></span>' +
        '<div class="album-page-dots"></div>' +
      '</footer>';

    document.body.append(overlay);
    viewer = overlay.querySelector(".album-page");
    counter = overlay.querySelector(".album-page-counter");
    dots = overlay.querySelector(".album-page-dots");
    heading = overlay.querySelector("#album-title");
    sub = overlay.querySelector("#album-subtitle");

    overlay.querySelector(".album-close-btn").onclick = close;
    overlay.querySelector(".prev").onclick = prev;
    overlay.querySelector(".next").onclick = next;

    // Lightbox modal for enlarged image
    lightbox = el("div", "album-lightbox");
    const img = el("img");
    img.alt = "Full-size memory";
    lightbox.append(img);
    lightbox.onclick = () => {
      lightbox.classList.remove("active");
      img.removeAttribute("src");
    };
    document.body.append(lightbox);

    // Keyboard controls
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

    // Touch swipe gestures
    let sx = 0;
    overlay.addEventListener(
      "touchstart",
      (e) => (sx = e.changedTouches[0].clientX),
      { passive: true }
    );
    overlay.addEventListener(
      "touchend",
      (e) => {
        const dx = sx - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 45) {
          dx > 0 ? next() : prev();
        }
      },
      { passive: true }
    );

    // Attach click listeners to cards in DOM (.memory-gallery .album-card)
    bindCardClicks();
  }

  function bindCardClicks() {
    const cards = document.querySelectorAll(".memory-gallery .album-card");
    cards.forEach((card) => {
      const albumId = card.getAttribute("data-album");
      const matched = albums.find((a) => a.id.toLowerCase() === (albumId || "").toLowerCase());
      if (matched) {
        card.style.cursor = "pointer";
        card.onclick = (e) => {
          e.preventDefault();
          open(matched);
        };
      }
    });
  }

  function open(a) {
    active = a;
    page = 0;
    heading.textContent = a.title;
    sub.textContent = a.subtitle || "";
    dots.replaceChildren();

    const list = Array.isArray(a.photos) ? a.photos : [];
    list.forEach((_, i) => {
      const d = el("button", "album-page-dot");
      d.type = "button";
      d.setAttribute("aria-label", `Go to photo ${i + 1}`);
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
    const list = Array.isArray(active.photos) ? active.photos : [];
    page = i;
    viewer.className = "album-page" + (dir ? ` flip-${dir}` : "");
    viewer.replaceChildren();

    const p = list[i];
    if (p) {
      const frame = el("div", "album-page-frame");
      const wrap = el("div", "album-page-image");
      const im = el("img");
      im.src = p.src;
      im.alt = `${active.title} memory ${i + 1}`;
      im.onclick = () => {
        lightbox.querySelector("img").src = p.src;
        lightbox.classList.add("active");
      };
      wrap.append(im);

      const c = captions[active.id] || [];
      frame.append(
        wrap,
        el(
          "p",
          "album-page-caption",
          c.length ? c[i % c.length] : "A memory to treasure ✨"
        )
      );
      viewer.append(frame);

      if (list[i + 1]) {
        const preload = new Image();
        preload.src = list[i + 1].src;
      }
    } else {
      const empty = el("div", "album-empty-state");
      empty.append(
        el("div", "", "📷"),
        el("h3", "", "No photos in this album"),
        el("p", "", "Check back soon for memories!")
      );
      viewer.append(empty);
    }

    counter.textContent = `${list.length ? i + 1 : 0} / ${list.length}`;
    dots
      .querySelectorAll("button")
      .forEach((d, n) => d.classList.toggle("active", n === i));

    overlay.querySelector(".prev").disabled = i <= 0 || !list.length;
    overlay.querySelector(".next").disabled = i >= list.length - 1 || !list.length;
  }

  function next() {
    if (active && page < (active.photos || []).length - 1) {
      show(page + 1, "right");
    }
  }

  function prev() {
    if (active && page > 0) {
      show(page - 1, "left");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    setup();
  });
})();
