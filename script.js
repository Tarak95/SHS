// ── CALENDAR ──────────────────────────────────────────
const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];

const today = new Date();
let curMonth = today.getMonth();
let curYear  = today.getFullYear();

function renderCalendar() {
  const title   = document.getElementById("cal-title");
  const grid    = document.getElementById("cal-grid");
  const firstDay     = new Date(curYear, curMonth, 1).getDay();
  const daysInMonth  = new Date(curYear, curMonth + 1, 0).getDate();

  title.textContent = `${MONTHS[curMonth]} ${curYear}`;

  // Build header labels
  let html = DAYS.map(d => `<div class="cal-day-label">${d}</div>`).join("");

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-day empty"></div>`;
  }

  // Day cells
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday =
      d === today.getDate() &&
      curMonth === today.getMonth() &&
      curYear  === today.getFullYear();
    html += `<div class="cal-day${isToday ? " today" : ""}">${d}</div>`;
  }

  grid.innerHTML = html;
}

function changeMonth(dir) {
  curMonth += dir;
  if (curMonth > 11) { curMonth = 0;  curYear++; }
  if (curMonth < 0)  { curMonth = 11; curYear--; }
  renderCalendar();
}

// Init calendar on page load
renderCalendar();


// ── SMOOTH SCROLL for nav links ────────────────────────
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
