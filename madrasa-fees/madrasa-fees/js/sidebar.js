// Shared sidebar — injected into every internal page.
// To highlight the right nav item, each page sets:  window.ACTIVE_NAV = "students";
// before this script runs (see bottom of each HTML file).

const NAV_ITEMS = [
  { key: "dashboard",   label: "Dashboard",   icon: "🏠", href: "dashboard.html" },
  { key: "students",    label: "Students",    icon: "👥", href: "students.html" },
  { key: "courses",     label: "Courses",     icon: "📚", href: "courses.html" },
  { key: "feesdesk",    label: "Fees Desk",   icon: "💰", href: "fees-desk.html" },
  { key: "invoices",    label: "Invoices",    icon: "🧾", href: "invoices.html" },
  { key: "payments",    label: "Payments",    icon: "💳", href: "payments.html" },
  { key: "reports",     label: "Reports",     icon: "📊", href: "reports.html" },
  { key: "scholarship", label: "Scholarship", icon: "🎓", href: "scholarship.html" },
  { key: "settings",    label: "Settings",    icon: "⚙️", href: "settings.html" },
];

function renderSidebar() {
  const active = window.ACTIVE_NAV || "";

  const itemsHtml = NAV_ITEMS.map(item => {
    const activeClass = item.key === active ? "active" : "";
    return `<li><a href="${item.href}" class="${activeClass}">
              <span class="nav-icon">${item.icon}</span> ${item.label}
            </a></li>`;
  }).join("");

  const sidebarHtml = `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">🌙</div>
        <div class="logo-text">MADRASA<br>FEES MANAGEMENT</div>
      </div>
      <ul class="sidebar-nav">
        ${itemsHtml}
      </ul>
    </aside>
  `;

  document.getElementById("sidebar-placeholder").outerHTML = sidebarHtml;
}

document.addEventListener("DOMContentLoaded", renderSidebar);
