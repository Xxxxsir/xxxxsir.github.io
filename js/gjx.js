// Modern vanilla JavaScript version - no jQuery dependency

let is_selected = true;

function load_selected() {
  const papers = document.querySelectorAll("#all-papers-container .pubs");
  const pubsSelectedElement = document.getElementById("pubs_selected");
  pubsSelectedElement.innerHTML = "";

  let html = "";

  // Map each topic to a html string.
  const topics_html = {
    fairness: "",
    generalization: "",
    pcircuits: "",
    replearn: "",
    llm: "",
    mtl: "",
    explanation: "",
  };

  const topics = {
    llm: "Large Language Models",
    fairness: "Algorithmic Fairness",
    generalization: "Distributional Robustness / Domain Adaptation & Generalization / Transfer Learning",
    pcircuits: "Neural Symbolic AI / Probabilistic Circuits",
    replearn: "Invariant Representation Learning",
    mtl: "Multitask Learning / Multi-objective Optimization",
    explanation: "Explainable AI",
  };

  // Iterate through all the topics.
  for (let k in topics) {
    topics_html[k] += `<h4 style='color: #b00;'>${topics[k]}</h4>`;
    topics_html[k] += '<div class="table-responsive"><table class="table table-hover">';
  }

  // Add the papers to the html string.
  for (let pid = 0; pid < papers.length; pid++) {
    if (papers[pid].getAttribute("paper-select") === "true") {
      const topic = papers[pid].getAttribute("topic");
      topics_html[topic] += "<tr><td>";
      topics_html[topic] += papers[pid].innerHTML;
      topics_html[topic] += "</td></tr>";
    }
  }

  // Close table tags
  for (let k in topics_html) {
    topics_html[k] += "</table></div>";
  }

  html += topics_html["llm"];
  html += topics_html["explanation"];
  html += topics_html["generalization"];
  html += topics_html["fairness"];
  html += topics_html["mtl"];
  html += topics_html["pcircuits"];

  // Add the html string to the page.
  pubsSelectedElement.innerHTML = html;

  // Show/hide sections
  document.getElementById("pubs_all").style.display = "none";
  document.getElementById("pubs_selected").style.display = "block";

  // Update button styles
  const selectedBtn = document.getElementById("pub-by-selected");
  const dateBtn = document.getElementById("pub-by-date");

  selectedBtn.style.color = "#000000";
  selectedBtn.style.textDecoration = "underline";
  dateBtn.style.color = "";
  dateBtn.style.textDecoration = "";

  // Update the global flag.
  is_selected = true;
  return false;
}

function load_all() {
  const papers = document.querySelectorAll("#all-papers-container .pubs");
  const pubsAllElement = document.getElementById("pubs_all");
  pubsAllElement.innerHTML = "";

  let html = "";

  for (let pid = 0; pid < papers.length; pid++) {
    const currentYear = papers[pid].getAttribute("paper-year");
    const prevYear = pid > 0 ? papers[pid - 1].getAttribute("paper-year") : null;

    if (pid === 0 || prevYear !== currentYear) {
      const year = parseInt(currentYear);
      if (year > 2015) {
        html += `<h3 id='year-${year}'>${year}</h3>`;
      } else {
        html += `<h3 id='year-${year}'>${year} and Before</h3>`;
      }
      html += '<div class="table-responsive"><table class="table table-hover">';
    }

    html += "<tr><td>";
    html += papers[pid].innerHTML;
    html += "</td></tr>";

    const nextYear = pid < papers.length - 1 ? papers[pid + 1].getAttribute("paper-year") : null;
    if (pid === papers.length - 1 || currentYear !== nextYear) {
      html += "</table></div>";
    }
  }

  pubsAllElement.innerHTML = html;

  // Show/hide sections
  document.getElementById("pubs_selected").style.display = "none";
  document.getElementById("pubs_all").style.display = "block";

  // Update button styles
  const selectedBtn = document.getElementById("pub-by-selected");
  const dateBtn = document.getElementById("pub-by-date");

  selectedBtn.style.color = "";
  selectedBtn.style.textDecoration = "";
  dateBtn.style.color = "#000000";
  dateBtn.style.textDecoration = "underline";

  // Update the global flag.
  is_selected = false;
  return false;
}

// Function to update footer date automatically
function updateFooterDate() {
  const dateElement = document.getElementById('last-updated-date');
  if (dateElement) {
    const now = new Date();
    const options = { year: 'numeric', month: 'short' };
    const formattedDate = now.toLocaleDateString('en-US', options);
    dateElement.textContent = formattedDate;
  }
}

// Modern event listeners
document.addEventListener('DOMContentLoaded', function () {
  const selectedBtn = document.getElementById("pub-by-selected");
  const dateBtn = document.getElementById("pub-by-date");

  if (selectedBtn) {
    selectedBtn.addEventListener("click", function (e) {
      e.preventDefault();
      load_selected();
    });
  }

  if (dateBtn) {
    dateBtn.addEventListener("click", function (e) {
      e.preventDefault();
      load_all();
    });
  }

  // Initialize with selected publications
  if (selectedBtn) {
    load_selected();
  }

  // Update footer date automatically
  updateFooterDate();
});

// Modern display toggle function for collapsible content
function display(id) {
  const element = document.getElementById(id);
  if (element) {
    const currentDisplay = window.getComputedStyle(element).display;
    // element.style.display = currentDisplay === 'none' ? 'block' : 'none';
    element.style.display = currentDisplay === 'none' ? 'inline' : 'none';

    if (is_selected) {
      const selectedBtn = document.getElementById("pub-by-selected");
      if (selectedBtn) selectedBtn.click();
    } else {
      const dateBtn = document.getElementById("pub-by-date");
      if (dateBtn) dateBtn.click();
    }
  }
}



// Toggle blocks for Publications (Abstract / BibTeX)
document.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-toggle-target]");
  if (!btn) return;

  e.preventDefault();
  const sel = btn.getAttribute("data-toggle-target");
  const el = document.querySelector(sel);
  if (!el) return;

  // toggle
  const isOpen = el.style.display === "block";
  el.style.display = isOpen ? "none" : "block";
});
// End of gjx.js