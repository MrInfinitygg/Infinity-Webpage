/* ==========================================================
   INFINITY: edit this CONFIG block, nothing else is required.
   ========================================================== */
const CONFIG = {
  email: "pubudushan08@gmail.com",
  twitchChannel: "mr_infinitygg",   // the name in your twitch.tv/... link
  youtubeChannelUrl: "https://www.youtube.com/@infinitygg",

  // YouTube ID = the part after "v=" in a video link.
  // https://www.youtube.com/watch?v=dQw4w9WgXcQ  ->  "dQw4w9WgXcQ"
  // The first render is shown large at the top of the section.
  renders: [
    { id: "Q45jcbPekY0", title: "Waves" },
    { id: "CXJU1yeT_pU", title: "Ground Up" },
    { id: "ylle1E2LayI", title: "Artifact" },
    { id: "eNSCdxTVPU0", title: "Box Rain" },
    { id: "bWvA2i_xJcg", title: "Glitched Offices" }
  ],

  // Saved stream highlights on YouTube
  streams: [
    { id: "A4JLzzbO0qg", title: "Destiny 2 The Witch Queen : The Arival" },
    { id: "2H56Vx9q2nY", title: "Erosion Playtest" },
    { id: "UwLlBgqDrss", title: "Mafia Gameplay" }
  ],

  // Add or remove links freely
  socials: [
    { label: "YouTube", url: "https://www.youtube.com/@infinitygg" },
    { label: "Twitch", url: "https://www.twitch.tv/mr_infinitygg" },
    { label: "Instagram", url: "https://www.instagram.com/mr.infinitygg" },
    { label: "X", url: "https://x.com/Pubudu_Shan_" },
    { label: "TikTok", url: "https://www.tiktok.com/@mr.infinitygg" },
    { label: "GitHub", url: "https://github.com/MrInfinitygg" }
  ]
};

/* ---------------------------------------------------------- */

const isPlaceholder = (v) => !v || v.includes("YOUR_");
const $ = (id) => document.getElementById(id);

// Builds a video card. The YouTube player loads only when clicked,
// which keeps the page fast.
function videoCard(item, featured = false) {
  const btn = document.createElement("button");
  btn.className = "video";
  btn.type = "button";
  btn.setAttribute("aria-label", "Play " + item.title);

  const thumb = isPlaceholder(item.id)
    ? '<div class="ph"></div>'
    : `<img src="https://i.ytimg.com/vi/${item.id}/${featured ? "maxresdefault" : "hqdefault"}.jpg" alt="" loading="lazy">`;

  btn.innerHTML = `${thumb}<span class="play"></span><span class="cap">${item.title}</span>`;

  btn.addEventListener("click", () => {
    if (isPlaceholder(item.id)) return;
    btn.classList.add("playing");
    btn.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0"
      title="${item.title}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
      allowfullscreen></iframe>`;
  });
  return btn;
}

function renderVideos() {
  const [first, ...rest] = CONFIG.renders;
  if (first) $("featured").appendChild(videoCard(first, true));
  rest.forEach((r) => $("renderGrid").appendChild(videoCard(r)));
  CONFIG.streams.forEach((s) => $("streamGrid").appendChild(videoCard(s)));
}

function renderTwitch() {
  const box = $("twitchBox");
  const channel = CONFIG.twitchChannel;
  if (isPlaceholder(channel)) {
    box.innerHTML = '<div class="offline"><p>Add your Twitch channel name in script.js to show your live stream here.</p></div>';
    return;
  }
  // Twitch requires the site's domain in "parent". It is read automatically.
  const parent = location.hostname || "localhost";
  box.innerHTML = `<iframe src="https://player.twitch.tv/?channel=${encodeURIComponent(channel)}&parent=${parent}&muted=true"
    title="INFINITY live on Twitch" allowfullscreen></iframe>`;
}

function renderLinks() {
  $("youtubeLink").href = CONFIG.youtubeChannelUrl;
  $("twitchLink").href = "https://www.twitch.tv/" + CONFIG.twitchChannel;
  $("emailLink").href = "mailto:" + CONFIG.email;
  CONFIG.socials.forEach((s) => {
    const a = document.createElement("a");
    a.href = s.url; a.textContent = s.label;
    a.target = "_blank"; a.rel = "noopener";
    $("socials").appendChild(a);
  });
  $("year").textContent = new Date().getFullYear();
}

renderVideos();
renderTwitch();
renderLinks();
