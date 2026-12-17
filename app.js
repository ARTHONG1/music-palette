"use strict";
const $ = (s) => document.querySelector(s),
  icon = (k) => icons[k];
const art = [
  '<g transform="rotate(-6 180 96)"><rect x="85" y="36" width="195" height="116" rx="14" fill="#9172ec"/><rect x="81" y="31" width="195" height="116" rx="14" fill="white"/>' +
    Array.from(
      { length: 32 },
      (_, i) =>
        '<rect rx="2" stroke="none" x="' +
        (93 + (i % 8) * 22) +
        '" y="' +
        (42 + Math.floor(i / 8) * 18) +
        '" width="20" height="16" fill="' +
        ([3, 2, 1, 2, 0, 1, 2, 3][i % 8] == Math.floor(i / 8)
          ? ["#ed74a7", "#9574ea", "#54ceb3", "#ffb84f"][Math.floor(i / 8)]
          : "#f1eefb") +
        '"/>',
    ).join("") +
    '<circle cx="104" cy="132" r="8" fill="#7153db" stroke="none"/><path d="M102 128v8l6 -4" fill="white" stroke="none"/><path d="M132 132h100" stroke="#cecaee"/><circle cx="193" cy="132" r="5" fill="#6746df" stroke="none"/></g>',
  '<g fill="none" stroke-width="15"><path d="M61 112 Q97 49 133 99T210 105" stroke="#936bee"/><path d="M65 130 Q97 70 133 118T221 116" stroke="#ff836d"/><path d="M77 90Q99 43 134 77T197 91" stroke="#ffcb46"/></g><g transform="rotate(39 218 87)"><path d="M209 93L210 12Q216 -6 225 12L228 93" fill="#ffaf54"/><path d="M206 78h24v23h-24Z" fill="#fff"/><path d="M206 101Q195 110 197 122T190 145Q254 133 230 101Z" fill="#7050e1"/><path d="M206 101Q196 110 197 122Q213 111 220 121T238 120Q239 109 230 101Z" fill="#ff887e"/></g>',
  '<g transform="rotate(5 180 88)"><rect x="92" y="37" width="188" height="113" rx="13" fill="#d69d33"/><rect x="88" y="32" width="188" height="113" rx="13" fill="#fff"/><path d="M89 53H275"/><path d="M101 43h1m8 0h1m8 0h1" stroke-width="5"/><g stroke-width="2"><rect x="101" y="65" width="47" height="62" rx="5" fill="#b09af9"/><rect x="158" y="65" width="47" height="51" rx="5" fill="#ffc653"/><rect x="215" y="65" width="47" height="68" rx="5" fill="#69debb"/></g><path d="M128 104V82l9 4" fill="none"/><ellipse cx="122" cy="104" rx="6" ry="5" fill="#292442"/><path d="M170 85l9 9 15 -16M227 82h22m-22 10h13m-13 10h19" fill="none"/></g>',
  '<circle cx="131" cy="97" r="48" fill="#ff8182"/><path d="M166 128L222 29L282 128Z" fill="#9869fd"/><path d="M104 91q10 -18 18 0m18 0q10 -18 18 0m-39 17q13 17 25 0" fill="none"/>',
  '<g transform="translate(120 28)">' +
    Array.from(
      { length: 49 },
      (_, i) =>
        '<rect width="14" height="14" x="' +
        (i % 7) * 17 +
        '" y="' +
        Math.floor(i / 7) * 17 +
        '" rx="3" stroke="none" fill="' +
        ("0110110111111111111110111110001110000010000000000"[i] == "1"
          ? "#ff6982"
          : "white") +
        '"/>',
    ).join("") +
    "</g>",
  '<rect x="100" y="33" width="160" height="110" rx="10" fill="#fff"/><circle cx="202" cy="72" r="19" fill="#ffcc42"/><path d="M112 129l45 -60 38 40 24 -20 29 40Z" fill="#5ad5b1"/>',
];
function drawing(i) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 360 165"><g stroke="#30274d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    art[i] +
    '<path d="M45 92q2 12 11 13 -10 3 -11 14 -2 -12 -11 -14 10 -2 11 -13M302 106q1 9 9 11 -7 1 -9 10 -2 -9 -9 -10 8 -2 9 -11" fill="#fff" stroke-width="2"/><path d="M300 55v-25q9 7 16 4v10l-8 -1v18c-2 13 -25 10 -21 0q2 -6 13 -6" fill="#7959de" transform="rotate(14 302 50)" stroke-width="2.4"/></g></svg>'
  );
}
document
  .querySelectorAll("[data-i]")
  .forEach((el) => (el.outerHTML = icon(el.dataset.i)));
const order = [0, 1, 3, 4, 5, 2];
document
  .querySelectorAll(".art")
  .forEach((el, i) => (el.innerHTML = drawing(order[i])));
const info = {
  song: {
    title: "송 메이커 소개",
    id: "BqncqSxIwgc",
    credit: "Experiments with Google · 1분 38초",
    source:
      "https://blog.google/products-and-platforms/products/education/simple-music-making-everyone/",
  },
  paint: {
    title: "Paint With Music 작품 예시",
    src: "https://magenta.withgoogle.com/assets/musical-paint/2-1.mp4",
    credit:
      "Google Arts & Culture Lab 제작진이 Google Magenta에 소개한 작품 · 약 18초",
    source: "https://magenta.withgoogle.com/paint-with-music",
  },
  padlet: {
    title: "패들렛 소개",
    id: "VmxAYzuzA0o",
    credit: "Padlet · 2분 12초",
    source: "https://www.youtube.com/watch?v=VmxAYzuzA0o",
  },
};
const dialog = $("dialog"),
  player = $("#player");
document.querySelectorAll("[data-video]").forEach((button) =>
  button.addEventListener("click", () => {
    const { title, credit, source, id, src } = info[button.dataset.video];
    $("#videoTitle").textContent = title;
    $("#source").href = source;
    $("#external").href = src || "https://www.youtube.com/watch?v=" + id;
    $("#caption").textContent = credit;
    const media = document.createElement(id ? "iframe" : "video");
    media.title = title;
    if (id) {
      media.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      media.allowFullscreen = true;
      media.referrerPolicy = "strict-origin-when-cross-origin";
      media.src =
        "https://www.youtube-nocookie.com/embed/" +
        id +
        "?autoplay=1&rel=0&hl=ko";
    } else {
      media.controls = true;
      media.playsInline = true;
      media.autoplay = true;
      media.addEventListener("error", () => {
        $("#caption").textContent =
          "영상을 불러오지 못했습니다. 아래 공식 출처에서 작품 예시를 확인하세요.";
      });
      media.src = src;
    }
    player.replaceChildren(media);
    dialog.showModal();
  }),
);
$("#close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    dialog.close();
});
dialog.addEventListener("close", () => player.replaceChildren());

const filters = document.querySelector(".filters");
filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-group]");
  if (!selected) return;
  const group = selected.dataset.group;
  for (const btn of filters.querySelectorAll("button"))
    btn.setAttribute("aria-pressed", String(btn === selected));
  for (const row of document.querySelectorAll("#songList li"))
    row.hidden = group !== "0" && row.dataset.category !== group;
});
