const STORAGE_KEY = "corpu.courses";

const list = document.getElementById("course-list");
const form = document.getElementById("course-form");

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
};

const save = (courses) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));

let courses = load();

const render = () => {
  list.replaceChildren();
  if (courses.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "No courses yet — add one below.";
    list.appendChild(li);
    return;
  }
  for (const c of courses) {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = `${c.title} · ${c.hours}h`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      courses = courses.filter((x) => x.id !== c.id);
      save(courses);
      render();
    });
    li.append(label, remove);
    list.appendChild(li);
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const title = String(data.get("title") ?? "").trim();
  const hours = Number(data.get("hours")) || 1;
  if (!title) return;
  courses.push({ id: crypto.randomUUID(), title, hours });
  save(courses);
  form.reset();
  form.elements.title.focus();
  render();
});

render();
