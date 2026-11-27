<<<<<<< HEAD
(()=>{"use strict";
const albums=window.ALBUM_DATA||[],api="https://api.github.com/repos/Sanskriti2371/birthday-surprise/contents/",raw="https://raw.githubusercontent.com/Sanskriti2371/birthday-surprise/main/",ext=/\.(jpe?g|png|webp|gif|avif)$/i;
let active=null,page=0,overlay,viewer,counter,dots,heading,sub,lightbox;
const captions={traditional:["Timeless grace ✨","Elegance personified 🌸","Desi vibes 💫","Royal charm 👑"],diva:["Main character energy 👑","Born to shine ✨","Always the moment 💅","Iconic as always 💖"],together:["Us, always 💕","Better together 🥰","Partners in crime 😈","A thousand little moments ✨"],bachpan:["Where it all began 🧸","Little wonders 🌈","Innocent days 💫","Tiny smiles, big dreams 💖"]};
const el=(t,c,s)=>{let n=document.createElement(t);if(c)n.className=c;if(s!==undefined)n.textContent=s;return n};
async function load(a){for(const folder of [a.folder,...(a.folderAlternates||[])])try{let r=await fetch(api+folder.split("/").map(encodeURIComponent).join("/"));if(!r.ok)continue;let files=await r.json();a.folderFound=folder;return files.filter(x=>x.type==="file"&&ext.test(x.name)).sort((x,y)=>x.name.localeCompare(y.name,undefined,{numeric:true,sensitivity:"base"})).map(x=>({name:x.name,src:raw+folder.split("/").map(encodeURIComponent).join("/")+"/"+encodeURIComponent(x.name)}));}catch(e){console.warn(e)}a.missing=true;return[]}
function cards(){let grid=document.querySelector(".album-cards-grid");if(!grid)return;grid.replaceChildren();albums.forEach((a,i)=>{let b=el("button","album-card");b.type="button";b.style.animationDelay=i*.1+"s";let cover=el("div","album-card-image");if(a.photos[0]){let im=el("img");im.src=a.photos[0].src;im.alt=a.title+" album cover";im.loading="lazy";cover.append(im)}else cover.append(el("span","album-empty-icon","📷"));let info=el("div","album-card-info");info.append(el("h3","",a.title),el("p","",a.subtitle));b.append(cover,el("span","album-card-count",a.photos.length+" memories"),info);b.onclick=()=>open(a);grid.append(b)})}
function setup(){overlay=el("div","album-overlay");overlay.innerHTML='<div class="album-overlay-bg"></div><header class="album-header"><div><h2 id="album-title"></h2><span id="album-subtitle" class="album-subtitle"></span></div><button class="album-close-btn" aria-label="Close album">×</button></header><div class="album-content"><button class="album-nav prev" aria-label="Previous photo">❮</button><div class="album-page"></div><button class="album-nav next" aria-label="Next photo">❯</button></div><footer class="album-footer"><span class="album-page-counter"></span><div class="album-page-dots"></div></footer>';document.body.append(overlay);viewer=overlay.querySelector(".album-page");counter=overlay.querySelector(".album-page-counter");dots=overlay.querySelector(".album-page-dots");heading=overlay.querySelector("#album-title");sub=overlay.querySelector("#album-subtitle");overlay.querySelector(".album-close-btn").onclick=close;overlay.querySelector(".prev").onclick=prev;overlay.querySelector(".next").onclick=next;lightbox=el("div","album-lightbox");let img=el("img");img.alt="Full-size memory";lightbox.append(img);lightbox.onclick=()=>{lightbox.classList.remove("active");img.removeAttribute("src")};document.body.append(lightbox);document.addEventListener("keydown",e=>{if(lightbox.classList.contains("active")){if(e.key==="Escape")lightbox.click();return}if(!active)return;if(e.key==="Escape")close();if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev()});let sx=0;overlay.addEventListener("touchstart",e=>sx=e.changedTouches[0].clientX,{passive:true});overlay.addEventListener("touchend",e=>{let dx=sx-e.changedTouches[0].clientX;if(Math.abs(dx)>45)dx>0?next():prev()},{passive:true})}
function open(a){active=a;page=0;overlay.dataset.theme=a.id;heading.textContent=a.title;sub.textContent=a.subtitle;dots.replaceChildren();a.photos.forEach((_,i)=>{let d=el("button","album-page-dot");d.type="button";d.setAttribute("aria-label","Go to photo "+(i+1));d.onclick=()=>show(i,i>page?"right":"left");dots.append(d)});overlay.classList.add("active");document.body.style.overflow="hidden";show(0)}
function close(){overlay.classList.remove("active");document.body.style.overflow="";active=null}
function show(i,dir){if(!active)return;page=i;viewer.className="album-page"+(dir?" flip-"+dir:"");viewer.replaceChildren();let p=active.photos[i];if(p){let frame=el("div","album-page-frame"),wrap=el("div","album-page-image"),im=el("img");im.src=p.src;im.alt=active.title+" memory "+(i+1);im.onclick=()=>{lightbox.querySelector("img").src=p.src;lightbox.classList.add("active")};wrap.append(im);let c=captions[active.id]||[];frame.append(wrap,el("p","album-page-caption",c.length?c[i%c.length]:"A memory to treasure ✨"));viewer.append(frame);if(active.photos[i+1]){let preload=new Image();preload.src=active.photos[i+1].src}}else{let empty=el("div","album-empty-state");empty.append(el("div","","📂"),el("h3","","No photos found"),el("p","", "Please check that "+active.folder+" exists and contains image files."));viewer.append(empty)}counter.textContent=(i+1)+" / "+active.photos.length;dots.querySelectorAll("button").forEach((d,n)=>d.classList.toggle("active",n===i));overlay.querySelector(".prev").disabled=i===0||!active.photos.length;overlay.querySelector(".next").disabled=i>=active.photos.length-1||!active.photos.length}
function next(){if(active&&page<active.photos.length-1)show(page+1,"right")}function prev(){if(active&&page>0)show(page-1,"left")}
document.addEventListener("DOMContentLoaded",async()=>{await Promise.all(albums.map(async a=>a.photos=await load(a)));cards();setup()});
})();
=======
/* ============================================================
   MEMORY ALBUM GALLERY — Birthday Surprise
   Interactive photo album with page-turn animations
   ============================================================ */

(function () {
  "use strict";

  // --- ALBUM DATA ---
  const ALBUMS = [
    {
      id: "traditional",
      title: "Traditional",
      subtitle: "A little collection of timeless elegance",
      cover: "cover-traditional.jpg",
      folder: "traditional",
      photos: [
        "traditional-1.jpeg",
        "traditional-2.jpeg",
        "traditional-3.jpeg",
        "traditional-4.jpeg",
        "traditional-5.jpeg",
        "traditional-6.jpeg",
      ],
    },
    {
      id: "diva",
      title: "Diva",
      subtitle: "Because she was always the main character",
      cover: "cover-diva.jpg",
      folder: "diva",
      photos: [
        "diva-1.jpeg",
        "diva-2.jpeg",
      ],
    },
    {
      id: "together",
      title: "Us Together",
      subtitle: "A thousand little moments, one beautiful story",
      cover: "cover-together.jpg",
      folder: "together",
      photos: [
        "together-1.jpeg",
        "together-2.jpeg",
        "together-3.jpeg",
        "together-4.jpeg",
        "together-5.jpeg",
      ],
    },
    {
      id: "bachpan",
      title: "Bachpan",
      subtitle: "Where all the little memories began",
      cover: "cover-bachpan.jpg",
      folder: "bachpan",
      photos: [
        "bachpan-1.jpeg",
        "bachpan-2.jpeg",
        "bachpan-3.jpeg",
        "bachpan-4.jpeg",
        "bachpan-5.jpeg",
      ],
    },
    {
      id: "dance",
      title: "Dance",
      subtitle: "Every move tells a story of pure joy",
      cover: "cover-dance.jpg",
      folder: "Dance",
      photos: [
        "dance-1.jpeg",
        "dance-2.jpeg",
        "dance-3.jpeg",
        "dance-4.jpeg",
        "dance-5.jpeg",
      ],
    },
  ];

  // Cute captions per album (cycling)
  const CAPTIONS = {
    traditional: [
      "Timeless grace ✨",
      "Elegance personified 🌸",
      "Desi vibes 💫",
      "Royal charm 👑",
      "Classic beauty 🌺",
      "Simply stunning 💖",
    ],
    diva: [
      "Main character energy 👑",
      "Born to shine ✨",
      "She walked in and owned it 💅",
    ],
    together: [
      "Us, always 💕",
      "Better together 🤝",
      "My favourite person 🥰",
      "Making memories 📸",
      "Partners in crime 😈",
    ],
    bachpan: [
      "Little wonders 🌟",
      "Where it all began 🧸",
      "Innocent days 🌈",
      "Pure magic 💫",
      "The cutest chapter ✨",
    ],
    dance: [
      "Lost in the rhythm 💃",
      "Dancing queen 👑",
      "Feel the beat 🎵",
      "Grace in motion ✨",
      "Born to dance 🌟",
    ],
  };

  let currentAlbum = null;
  let currentPage = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  // --- DOM ELEMENTS (created after DOMContentLoaded) ---
  let overlay, pageContainer, pageCounter, pageDots, lightbox, lightboxImg;
  let headerTitle, headerSubtitle;

  // --- BUILD ALBUM CARDS IN HTML ---
  function buildAlbumCards() {
    const grid = document.querySelector(".album-cards-grid");
    if (!grid) return;

    ALBUMS.forEach((album, idx) => {
      const card = document.createElement("div");
      card.className = "album-card";
      card.setAttribute("data-album", album.id);
      card.style.animationDelay = `${idx * 0.1}s`;

      card.innerHTML = `
        <div class="album-card-sparkle">✨</div>
        <div class="album-card-count">${album.photos.length} photos</div>
        <div class="album-card-image">
          <img src="${album.cover}" alt="${album.title}" loading="lazy">
        </div>
        <div class="album-card-info">
          <h3>${album.title}</h3>
          <p>${album.subtitle}</p>
        </div>
      `;

      card.addEventListener("click", () => openAlbum(album));
      grid.appendChild(card);
    });
  }

  // --- BUILD OVERLAY MARKUP ---
  function buildOverlay() {
    overlay = document.createElement("div");
    overlay.className = "album-overlay";
    overlay.id = "album-overlay";

    overlay.innerHTML = `
      <div class="album-overlay-bg"></div>
      <div class="album-sparkles" id="album-sparkles"></div>

      <div class="album-header">
        <div class="album-header-left">
          <h2 id="album-title"></h2>
          <span class="album-subtitle" id="album-subtitle"></span>
        </div>
        <button class="album-close-btn" id="album-close" aria-label="Close album">✕</button>
      </div>

      <div class="album-content">
        <button class="album-nav prev" id="album-prev" aria-label="Previous photo">❮</button>
        <div class="album-page" id="album-page-container"></div>
        <button class="album-nav next" id="album-next" aria-label="Next photo">❯</button>
      </div>

      <div class="album-footer">
        <span class="album-page-counter" id="album-page-counter"></span>
        <div class="album-page-dots" id="album-page-dots"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Lightbox
    lightbox = document.createElement("div");
    lightbox.className = "album-lightbox";
    lightbox.id = "album-lightbox";
    lightbox.innerHTML = `<img id="album-lightbox-img" src="" alt="Full size photo">`;
    document.body.appendChild(lightbox);

    // Cache DOM refs
    pageContainer = document.getElementById("album-page-container");
    pageCounter = document.getElementById("album-page-counter");
    pageDots = document.getElementById("album-page-dots");
    headerTitle = document.getElementById("album-title");
    headerSubtitle = document.getElementById("album-subtitle");
    lightboxImg = document.getElementById("album-lightbox-img");

    // Event listeners
    document.getElementById("album-close").addEventListener("click", closeAlbum);
    document.getElementById("album-prev").addEventListener("click", prevPage);
    document.getElementById("album-next").addEventListener("click", nextPage);
    lightbox.addEventListener("click", closeLightbox);

    // Keyboard navigation
    document.addEventListener("keydown", handleKeyboard);

    // Touch/swipe support
    overlay.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    overlay.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    // Create sparkle particles
    createSparkles();
  }

  // --- SPARKLE PARTICLES ---
  function createSparkles() {
    const container = document.getElementById("album-sparkles");
    for (let i = 0; i < 20; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "album-sparkle";
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      sparkle.style.animationDelay = `${Math.random() * 4}s`;
      sparkle.style.animationDuration = `${3 + Math.random() * 3}s`;
      const colors = ["#FFDAB9", "#FF8B77", "#FFB7B2", "#E29578", "#88304E"];
      sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
      container.appendChild(sparkle);
    }
  }

  // --- OPEN ALBUM ---
  function openAlbum(album) {
    currentAlbum = album;
    currentPage = 0;

    headerTitle.textContent = album.title;
    headerSubtitle.textContent = album.subtitle;

    // Build dots
    pageDots.innerHTML = "";
    album.photos.forEach((_, i) => {
      const dot = document.createElement("div");
      dot.className = "album-page-dot" + (i === 0 ? " active" : "");
      dot.addEventListener("click", () => goToPage(i));
      pageDots.appendChild(dot);
    });

    renderPage(0);
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  // --- CLOSE ALBUM ---
  function closeAlbum() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
    currentAlbum = null;
    currentPage = 0;
  }

  // --- RENDER PAGE ---
  function renderPage(index, direction) {
    if (!currentAlbum) return;
    const album = currentAlbum;
    const photo = album.photos[index];
    const src = `${album.folder}/${photo}`;
    const captions = CAPTIONS[album.id] || [];
    const caption = captions[index % captions.length] || "";

    // Animation class
    let animClass = "";
    if (direction === "left") animClass = "flip-left";
    else if (direction === "right") animClass = "flip-right";

    pageContainer.className = "album-page" + (animClass ? ` ${animClass}` : "");

    pageContainer.innerHTML = `
      <div class="album-page-frame">
        <div class="album-page-corner tl"></div>
        <div class="album-page-corner tr"></div>
        <div class="album-page-image">
          <img src="${src}" alt="${album.title} photo ${index + 1}" loading="lazy" id="album-current-img">
        </div>
        <div class="album-page-caption">
          <p>${caption}</p>
        </div>
        <div class="album-page-corner bl"></div>
        <div class="album-page-corner br"></div>
      </div>
    `;

    // Click image for lightbox
    const img = document.getElementById("album-current-img");
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => openLightbox(src));

    // Update counter
    pageCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(album.photos.length).padStart(2, "0")}`;

    // Update dots
    const dots = pageDots.querySelectorAll(".album-page-dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    // Update nav buttons
    document.getElementById("album-prev").disabled = index === 0;
    document.getElementById("album-next").disabled = index === album.photos.length - 1;

    currentPage = index;
  }

  // --- NAVIGATION ---
  function nextPage() {
    if (!currentAlbum || currentPage >= currentAlbum.photos.length - 1) return;
    renderPage(currentPage + 1, "right");
  }

  function prevPage() {
    if (!currentAlbum || currentPage <= 0) return;
    renderPage(currentPage - 1, "left");
  }

  function goToPage(index) {
    if (!currentAlbum) return;
    const direction = index > currentPage ? "right" : "left";
    renderPage(index, direction);
  }

  // --- KEYBOARD NAVIGATION ---
  function handleKeyboard(e) {
    if (!currentAlbum) return;

    if (lightbox.classList.contains("active")) {
      if (e.key === "Escape") closeLightbox();
      return;
    }

    if (overlay.classList.contains("active")) {
      if (e.key === "ArrowRight" || e.key === "d") nextPage();
      else if (e.key === "ArrowLeft" || e.key === "a") prevPage();
      else if (e.key === "Escape") closeAlbum();
    }
  }

  // --- SWIPE ---
  function handleSwipe() {
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) < 50) return;
    if (diff > 0) nextPage();
    else prevPage();
  }

  // --- LIGHTBOX ---
  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add("active");
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImg.src = "";
  }

  // --- INIT ---
  document.addEventListener("DOMContentLoaded", () => {
    buildAlbumCards();
    buildOverlay();
  });
})();
>>>>>>> 9049921 (changed)
