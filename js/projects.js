/* ==========================================================================
   PROJECT LIST — the single source of truth for the Projects page.

   To add a project:
     1. Copy projects/project-template.html to projects/your-project-name.html
        and fill it in.
     2. Add one entry to the PROJECTS array below.
     3. (Optional) Put a thumbnail image in assets/images/.

   Fields:
     title        – card title
     description  – one-line summary shown on the card
     thumbnail    – path to image, relative to the site root
     thumbnailAlt – alt text describing the thumbnail (for screen readers)
     link         – path to the project's page, relative to the site root
     featured     – true to show a "Featured" badge and list it first

   Cards appear in the order listed here (featured projects go first).
   ========================================================================== */

const PROJECTS = [
  {
    title: "Discovery Project",
    description: "Arduino LCD Arcade Game Console & Reaction Tester",
    thumbnail: "assets/images/discovery-thumb.png?v=2",
    thumbnailAlt: "Chalkboard drawing of a progress bar labeled Work in Progress",
    link: "projects/discovery-project.html",
    featured: true
  },
  {
    title: "ContactVault",
    description: "Full-Stack Contact Manager with JWT Authentication & Role-Based Access Control",
    thumbnail: "assets/images/contactvault-thumb.jpg?v=2",
    thumbnailAlt: "ContactVault logo with a JWT + RBAC badge",
    link: "projects/contactvault.html",
    featured: false
  },
  {
    title: "Vex Robotics",
    description: "Robot and Autonomous Pathing Code for the VEX V5 VRC 24-25 High Stakes Season",
    thumbnail: "assets/images/vex-robotics-thumb.jpg?v=2",
    thumbnailAlt: "VEX V5 Robotics Competition High Stakes logo with stacked game rings",
    link: "projects/vex-robotics.html",
    featured: false
  }

  // Add new projects here, e.g.:
  // ,{
  //   title: "My Next Project",
  //   description: "One sentence about it.",
  //   thumbnail: "assets/images/my-next-project-thumb.jpg",
  //   thumbnailAlt: "Photo of ...",
  //   link: "projects/my-next-project.html",
  //   featured: false
  // }
];

/* ---------- Rendering (you shouldn't need to edit below) ---------- */
(function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  const ordered = PROJECTS
    .map(function (p, i) { return Object.assign({ _i: i }, p); })
    .sort(function (a, b) { return (b.featured === true) - (a.featured === true) || a._i - b._i; });

  grid.innerHTML = "";

  ordered.forEach(function (p) {
    const card = document.createElement("a");
    card.className = "project-card" + (p.featured ? " is-featured" : "");
    card.href = p.link;

    const frame = document.createElement("div");
    frame.className = "img-frame";
    frame.dataset.label = "[THUMBNAIL: " + p.thumbnail + "]";
    const img = document.createElement("img");
    img.src = p.thumbnail;
    img.alt = p.thumbnailAlt || "";
    img.loading = "lazy";
    frame.appendChild(img);

    const body = document.createElement("div");
    body.className = "project-card-body";

    if (p.featured) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "Featured";
      body.appendChild(badge);
    }

    const h = document.createElement("h2");
    h.textContent = p.title;
    const desc = document.createElement("p");
    desc.textContent = p.description;
    const cta = document.createElement("span");
    cta.className = "card-cta";
    cta.setAttribute("aria-hidden", "true");
    cta.textContent = "View project →";

    body.append(h, desc, cta);
    card.append(frame, body);
    grid.appendChild(card);

    if (typeof watchImage === "function") watchImage(img);
  });
})();
