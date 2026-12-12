// Experience: counted from 2020, the year I started programming.
const START_YEAR = 2020;
const now = new Date().getFullYear();

document.getElementById("years").textContent = `${Math.max(1, now - START_YEAR)}+`;
document.getElementById("year").textContent = now;

// Projects are listed in projects.json.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function projectCard(project) {
  const card = el("a", "project");
  card.href = project.link;
  card.target = "_blank";
  card.rel = "noopener";

  if (project.image) {
    const media = el("div", "project-media");
    const img = el("img");
    img.src = project.image;
    img.alt = `${project.name} preview`;
    img.loading = "lazy";
    img.onerror = () => media.remove();
    media.appendChild(img);
    card.appendChild(media);
  }

  const body = el("div", "project-body");
  const title = el("h3", "project-title", project.name);
  title.appendChild(el("span", "", "↗"));
  body.appendChild(title);
  body.appendChild(el("p", "", project.description));

  const tags = el("div", "tags");
  (project.tags || []).forEach((t) => tags.appendChild(el("span", "tag", t)));
  body.appendChild(tags);

  card.appendChild(body);
  return card;
}

async function loadProjects() {
  const list = document.querySelector(".project-list");
  try {
    const response = await fetch("./projects.json");
    const projects = await response.json();
    list.replaceChildren(...projects.map(projectCard));
  } catch (err) {
    console.error(err);
    list.replaceChildren(el("p", "muted", "Projects could not be loaded. See GitHub for the full list."));
  }
}

loadProjects();
