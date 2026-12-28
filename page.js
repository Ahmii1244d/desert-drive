// Links come from config.js. An empty one says "opens soon" (shop links) or is not shown at all (contact).
for (const a of document.querySelectorAll("[data-link]")) {
  const to = SITE[a.dataset.link];
  if (to) a.href = to;
  else a.dataset.soon = "";
}
const show = (id, on) => { document.getElementById(id).hidden = !on; };
if (SITE.whatsapp) document.getElementById("whatsapp").href = "https://wa.me/" + SITE.whatsapp.replace(/\D/g, "");
if (SITE.email) document.getElementById("email").href = "mailto:" + SITE.email + "?subject=Desert%20Drive";
if (SITE.newsletter) document.getElementById("letter").action = SITE.newsletter;
show("whatsapp", SITE.whatsapp); show("email", SITE.email); show("letter", SITE.newsletter);
show("news", SITE.whatsapp || SITE.email || SITE.newsletter);

const film = document.getElementById("film"), screen_ = document.getElementById("screen");
document.getElementById("watch").onclick = () => {
  const id = (SITE.trailer.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{6,})/) || [])[1];
  const box = document.createElement(id ? "iframe" : "video");
  if (id) { box.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1"; box.allow = "autoplay; fullscreen"; box.title = "Trailer"; }
  else { box.src = "video/trailer.mp4"; box.controls = true; box.autoplay = true; }
  screen_.replaceChildren(box);
  film.showModal();
};
document.getElementById("shut").onclick = () => film.close();
film.onclose = () => screen_.replaceChildren();
if (matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelector(".hero-film").pause();
