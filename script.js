// Single source of truth: add a project here and it appears on Projects + gets its own page.
const PROJECTS = [
  {
    id: "event-planner",
    title: "Event Planner",
    type: "Coding",
    summary: "A full-stack web app where friends make plans, vote on a time, and comment.",
    image: "images/event-planner.jpg",
    alt: "Popup Bagels truck with a line of people outside a shop, used as the featured plan",
    goal: "Plans with friends end up scattered across group chats, calendars, and notes. I wanted one simple place to create a plan, invite people, pick a time, and see who is coming.",
    tools: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "React", "HTML/CSS", "JavaScript"],
    learned:
      "How data moves from the browser to the server and back. I built routes with permission checks, a six-table database, and a React front end. I also learned why file servers differ from application servers, and why a database needs migrations.",
  },
  {
    id: "project-2",
    title: "Project 2 title",
    type: "Data analysis",
    summary: "One sentence about the question you asked and the data you used.",
    image: "",
    alt: "",
    goal: "Replace with the problem or question this project answers.",
    tools: ["Python", "Excel", "Tableau"],
    learned: "Replace with what you learned.",
  },
  {
    id: "project-3",
    title: "Project 3 title",
    type: "Class assignments",
    summary: "One sentence about what you made for this class.",
    image: "",
    alt: "",
    goal: "Replace with the goal of this assignment.",
    tools: ["Skill 1", "Skill 2"],
    learned: "Replace with what you learned.",
  },
];
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

const list = document.getElementById("project-list");
if (list) {
  const draw = (f) => {
    list.innerHTML =
      PROJECTS.filter((p) => f === "All" || p.type === f)
        .map(
          (p) => `
   <div class="card plan-row"><div class="plan-date">${esc(p.type)}</div>
   <div class="plan-info"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
   <p><a href="project.html?p=${p.id}">View project →</a></p></div></div>`,
        )
        .join("") || "<p>No projects in this category yet.</p>";
  };
  document.querySelectorAll("[data-filter]").forEach(
    (b) =>
      (b.onclick = () => {
        document.querySelectorAll("[data-filter]").forEach((x) => {
          x.classList.remove("active");
          x.setAttribute("aria-pressed", "false");
        });
        b.classList.add("active");
        b.setAttribute("aria-pressed", "true");
        draw(b.dataset.filter);
      }),
  );
  draw("All");
}

const slot = document.getElementById("project");
if (slot) {
  const p =
    PROJECTS.find((x) => x.id === new URLSearchParams(location.search).get("p")) || PROJECTS[0];
  document.title = p.title + " - Frida Cruz Rodriguez";
  slot.innerHTML = `<a class="back" href="projects.html">← Back to Projects</a><h1>${esc(p.title)}</h1>
   ${p.image ? `<div class="visual" role="img" aria-label="${esc(p.alt)}" style="background-image:url('${p.image}')"></div>` : `<div class="visual" role="img" aria-label="Project visual placeholder"></div>`}
   <h2>Goal / Problem</h2><p>${esc(p.goal)}</p>
   <h2>Tools &amp; Skills</h2><ul class="tags">${p.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
   <h2>What I Learned</h2><p>${esc(p.learned)}</p>`;
}

const form = document.getElementById("contact-form");
if (form) {
  form.onsubmit = async (e) => {
    e.preventDefault();
    const s = document.getElementById("form-status");
    s.textContent = "Sending...";
    try {
      const r = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (r.ok) {
        form.reset();
        s.textContent = "Thanks! Your message was sent.";
      } else {
        s.textContent = "Something went wrong. Please email me directly instead.";
      }
    } catch {
      s.textContent = "Could not send. Check your connection or email me directly.";
    }
  };
}
