const posts = [
  {
    title: "Welcome to my blog",
    description: "Why I started writing here, and what you can expect to find.",
    url: "posts/welcome.html",
  },
  {
    title: "The ground water flow equation",
    description:
      "Deriving the ground water flow equation from first principles",
    url: "posts/groundwaterflow.html",
  },
];
const root = document.getElementById("posts");
if (root)
  root.innerHTML = posts
    .map(
      (p) =>
        `<article class="post"><h3><a href="${p.url}">${p.title} ↗</a></h3><p>${p.description}</p></article>`,
    )
    .join("");
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
const saved = localStorage.getItem("theme");
if (saved) document.documentElement.dataset.theme = saved;
document.getElementById("theme")?.addEventListener("click", () => {
  const next =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
});
