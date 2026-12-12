const gradePoints = [
  ["O", 10], ["A+", 9], ["A", 8], ["B+", 7],
  ["B", 6], ["C", 5], ["P", 4], ["F", 0], ["Ab", 0]
];

// Official PCCOE FY B.Tech Computer Engineering curriculum,
// Academic Year 2026-27, Regulations 2026 (syllabus pages 7-8).
const pccoeTemplates = {
  1: [
    ["BSH31BS01", "Linear Algebra & Univariate Calculus", 2],
    ["BSH31BS02", "Linear Algebra & Univariate Calculus Laboratory", 1],
    ["BSH31BS03", "Engineering Physics", 3],
    ["BSH31BS04", "Engineering Physics Laboratory", 1],
    ["BCE31ES01", "Computational Thinking & Problem Solving", 3],
    ["BCE31ES02", "Digital Electronics & Computer Organization", 4],
    ["BCE31VS01", "Web Development Laboratory", 2],
    ["BSH31VE01", "Constitution of India", 2],
    ["BSH31AE01", "Communicative English", 1],
    ["BSH31CC01", "Life Skills 1", 1]
  ],
  2: [
    ["BSH32BS12", "Multivariate Calculus", 2],
    ["BSH32BS13", "Multivariate Calculus Laboratory", 1],
    ["BSH32BS09", "Engineering Chemistry", 3],
    ["BSH32BS10", "Engineering Chemistry Laboratory", 1],
    ["BCE32ES01", "Object Oriented Programming", 3],
    ["BCE32ES02", "Discrete Mathematics", 2],
    ["BCE32PC01", "Data Exploration and Visualization Laboratory", 2],
    ["BSH32VE02", "Universal Human Values", 2],
    ["BSH32AE02/03/04/05", "Professional English / German / Japanese / Business Story Telling", 1],
    ["BSH32IK02", "Indian Knowledge System", 2],
    ["BSH32CC02", "Life Skills 2", 1]
  ]
};
let cachedRecords = [];
let editingSemester = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function subjectRow(containerId, subject = {}) {
  const container = document.getElementById(containerId);
  const row = document.createElement("div");
  row.className = "subject-row";
  const selectedPoint = subject.grade_point === undefined ? null : Number(subject.grade_point);
  const options = `<option value="" ${selectedPoint === null ? "selected" : ""}>Select grade</option>` +
    gradePoints.map(([label, point]) => {
      const selected = subject.grade_label
        ? subject.grade_label === label
        : selectedPoint === point && label !== "Ab" && (point !== 0 || label === "F");
      return `<option value="${point}" data-label="${label}" ${selected ? "selected" : ""}>${label} (${point})</option>`;
    }).join("");
  row.dataset.courseCode = subject.course_code || "";
  row.innerHTML = `
    <label>Subject name<input class="subject-name" type="text" placeholder="e.g. Mathematics" value="${escapeHtml(subject.name || "")}"></label>
    <label>Credits<input class="subject-credits" type="number" min="0.1" step="0.1" placeholder="e.g. 3" value="${subject.credits ?? ""}"></label>
    <label>Letter grade<select class="subject-grade">${options}</select></label>
    <button class="remove-row" type="button" aria-label="Remove subject">×</button>`;
  row.querySelector(".remove-row").addEventListener("click", () => {
    if (container.children.length > 1) row.remove();
    else showToast("Keep at least one subject row.");
  });
  container.appendChild(row);
}

function readSubjects(containerId) {
  return [...document.querySelectorAll(`#${containerId} .subject-row`)].map(row => {
    const grade = row.querySelector(".subject-grade");
    const selected = grade.options[grade.selectedIndex];
    return {
      course_code: row.dataset.courseCode || "",
      name: row.querySelector(".subject-name").value.trim(),
      credits: Number(row.querySelector(".subject-credits").value),
      grade_label: selected?.dataset.label || "",
      grade_point: grade.value === "" ? -1 : Number(grade.value)
    };
  });
}

function loadPccoeTemplate(containerId, semester) {
  const container = document.getElementById(containerId);
  const courses = pccoeTemplates[semester];
  if (!courses) return;
  container.innerHTML = "";
  courses.forEach(([courseCode, name, credits]) => {
    subjectRow(containerId, { course_code: courseCode, name, credits });
  });
  showToast(`PCCOE Semester ${semester} subjects loaded (${courses.reduce((sum, c) => sum + c[2], 0)} credits).`);
}

function showResult(elementId, title, value, caption) {
  const element = document.getElementById(elementId);
  element.classList.remove("hidden");
  element.innerHTML = `<div class="result-caption">${escapeHtml(title)}</div>
    <div class="result-big">${escapeHtml(value)}</div>
    <div class="result-caption">${escapeHtml(caption)}</div>`;
}

function navigate(sectionId) {
  document.querySelectorAll(".page-section").forEach(section => section.classList.toggle("active", section.id === sectionId));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.section === sectionId));
  const active = document.getElementById(sectionId);
  document.getElementById("pageTitle").textContent = active ? active.querySelector("h2")?.textContent || "Dashboard" : "Dashboard";
  document.getElementById("sidebar").classList.remove("open");
  if (sectionId === "analytics") refreshAnalytics();
  if (sectionId === "dashboard") refreshDashboard();
}

document.querySelectorAll(".nav-link").forEach(button => button.addEventListener("click", () => navigate(button.dataset.section)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.go)));
document.getElementById("mobileMenu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));

document.getElementById("todayLabel").textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

subjectRow("subjectRows");
subjectRow("trackerSubjectRows");
document.getElementById("addSubject").addEventListener("click", () => subjectRow("subjectRows"));
document.getElementById("trackerAddSubject").addEventListener("click", () => subjectRow("trackerSubjectRows"));
document.getElementById("loadCalcTemplate").addEventListener("click", () => {
  loadPccoeTemplate("subjectRows", Number(document.getElementById("calcTemplate").value));
});
document.getElementById("loadTrackerTemplate").addEventListener("click", () => {
  const semester = Number(document.getElementById("semesterNumber").value);
  if (semester !== 1 && semester !== 2) {
    showToast("PCCOE preset subjects are currently available for Semesters 1 and 2.");
    return;
  }
  loadPccoeTemplate("trackerSubjectRows", semester);
});

document.getElementById("calculateButton").addEventListener("click", async () => {
  try {
    const data = await apiRequest("/api/calculate", { method: "POST", body: JSON.stringify({ subjects: readSubjects("subjectRows") }) });
    showResult("calcResult", "YOUR SEMESTER SGPA", data.sgpa.toFixed(2), `Total credits: ${data.total_credits}`);
  } catch (error) { showToast(error.message); }
});

document.getElementById("saveSemester").addEventListener("click", async () => {
  const message = document.getElementById("trackerMessage");
  const saveButton = document.getElementById("saveSemester");
  message.textContent = "";
  message.classList.remove("error");
  const semester = document.getElementById("semesterNumber").value;
  const isEditing = editingSemester !== null;
  const url = isEditing ? `/api/records/${editingSemester}` : "/api/records";
  try {
    const data = await apiRequest(url, {
      method: isEditing ? "PUT" : "POST",
      body: JSON.stringify({ semester, subjects: readSubjects("trackerSubjectRows") })
    });
    message.textContent = isEditing ? "Semester updated successfully." : `Semester saved successfully. SGPA: ${data.record.sgpa.toFixed(2)}`;
    editingSemester = null;
    saveButton.textContent = "Save semester";
    document.getElementById("trackerSubjectRows").innerHTML = "";
    subjectRow("trackerSubjectRows");
    await refreshAll();
    showToast(isEditing ? "Semester updated." : "Semester record saved.");
  } catch (error) { message.textContent = error.message; message.classList.add("error"); }
});

function recordsTable(records, includeActions = false) {
  if (!records.length) return `<div class="empty-state">No semester records yet. Add one to get started.</div>`;
  return `<table class="data-table"><thead><tr><th>SEMESTER</th><th>SGPA</th><th>CREDITS</th>${includeActions ? "<th>ACTIONS</th>" : ""}</tr></thead><tbody>
    ${records.map(record => `<tr><td>Semester ${record.semester}</td><td><span class="grade-pill">${Number(record.sgpa).toFixed(2)}</span></td><td>${record.credits}</td>${includeActions ? `<td><button class="text-btn edit-record" data-sem="${record.semester}">Edit</button> &nbsp; <button class="text-btn delete-record" data-sem="${record.semester}">Delete</button></td>` : ""}</tr>`).join("")}
    </tbody></table>`;
}

async function loadRecords() {
  const data = await apiRequest("/api/records");
  cachedRecords = data.records;
  document.getElementById("allRecords").innerHTML = recordsTable(cachedRecords, true);
  document.getElementById("recentRecords").innerHTML = recordsTable([...cachedRecords].slice(-4).reverse(), false);
  document.querySelectorAll(".delete-record").forEach(button => button.addEventListener("click", async () => {
    if (!confirm(`Delete semester ${button.dataset.sem}?`)) return;
    try { await apiRequest(`/api/records/${button.dataset.sem}`, { method: "DELETE" }); await refreshAll(); showToast("Semester deleted."); }
    catch (error) { showToast(error.message); }
  }));
  document.querySelectorAll(".edit-record").forEach(button => button.addEventListener("click", () => beginEdit(Number(button.dataset.sem))));
  return data;
}

function beginEdit(semester) {
  const record = cachedRecords.find(item => Number(item.semester) === semester);
  if (!record) return;
  document.getElementById("semesterNumber").value = record.semester;
  const container = document.getElementById("trackerSubjectRows");
  container.innerHTML = "";
  record.subjects.forEach(subject => subjectRow("trackerSubjectRows", subject));
  const saveButton = document.getElementById("saveSemester");
  editingSemester = semester;
  saveButton.textContent = "Update semester";
  navigate("semesters");
  document.getElementById("trackerMessage").textContent = `Editing semester ${semester}.`;
}

async function refreshDashboard() {
  const data = await apiRequest("/api/analytics");
  document.getElementById("dashCgpa").textContent = data.cgpa.toFixed(2);
  document.getElementById("dashSemesters").textContent = data.total_semesters;
  document.getElementById("dashHighest").textContent = data.highest_sgpa.toFixed(2);
  document.getElementById("dashAverage").textContent = data.average_sgpa.toFixed(2);
  document.getElementById("chartEmpty").style.display = data.total_semesters ? "none" : "grid";
  if (typeof drawChart === "function") dashboardChart = drawChart("dashboardChart", data.labels, data.values, dashboardChart);
}

async function refreshAnalytics() {
  const data = await apiRequest("/api/analytics");
  document.getElementById("anHighest").textContent = data.highest_sgpa.toFixed(2);
  document.getElementById("anLowest").textContent = data.lowest_sgpa.toFixed(2);
  document.getElementById("anAverage").textContent = data.average_sgpa.toFixed(2);
  document.getElementById("anCount").textContent = data.total_semesters;
  document.getElementById("analyticsEmpty").style.display = data.total_semesters ? "none" : "grid";
  if (typeof drawChart === "function") analyticsChart = drawChart("analyticsChart", data.labels, data.values, analyticsChart);
}

async function refreshAll() {
  try { await loadRecords(); await refreshDashboard(); await refreshAnalytics(); }
  catch (error) { showToast(error.message); }
}

document.getElementById("predictButton").addEventListener("click", async () => {
  const result = document.getElementById("predictResult");
  try {
    const data = await apiRequest("/api/predict", { method: "POST", body: JSON.stringify({
      target_cgpa: document.getElementById("targetCgpa").value,
      remaining_semesters: document.getElementById("remainingSemesters").value,
      credits_per_semester: document.getElementById("futureCredits").value
    })});
    result.innerHTML = `<div><span class="eyebrow">REQUIRED AVERAGE SGPA</span><div class="prediction-number">${data.required_sgpa.toFixed(2)}</div><p class="prediction-status">${escapeHtml(data.status)}</p><p class="muted">Current CGPA: ${data.current_cgpa.toFixed(2)} · Remaining credits: ${data.remaining_credits}</p></div>`;
  } catch (error) { result.innerHTML = `<div class="result-placeholder"><h3>Check your inputs</h3><p>${escapeHtml(error.message)}</p></div>`; }
});

document.getElementById("simulateButton").addEventListener("click", async () => {
  const result = document.getElementById("simulateResult");
  try {
    const data = await apiRequest("/api/simulate", { method: "POST", body: JSON.stringify({
      future_sgpa: document.getElementById("whatSgpa").value,
      future_credits: document.getElementById("whatCredits").value
    })});
    result.innerHTML = `<div><span class="eyebrow">PROJECTED CGPA</span><div class="prediction-number">${data.predicted_cgpa.toFixed(2)}</div><p class="prediction-status">If you score ${data.future_sgpa.toFixed(2)} SGPA in a ${document.getElementById("whatCredits").value}-credit semester.</p><p class="muted">Current CGPA: ${data.current_cgpa.toFixed(2)}. Your saved records have not been changed.</p></div>`;
  } catch (error) { result.innerHTML = `<div class="result-placeholder"><h3>Check your inputs</h3><p>${escapeHtml(error.message)}</p></div>`; }
});

async function loadQuote() {
  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");
  quoteText.textContent = "Finding a little inspiration...";
  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) throw new Error("Quote service unavailable");
    const data = await response.json();
    quoteText.textContent = data.quote;
    quoteAuthor.textContent = "— " + data.author;
  } catch (error) {
    quoteText.textContent = "Small progress is still progress. Keep going, one step at a time.";
    quoteAuthor.textContent = "— Gradewise";
  }
}
document.getElementById("newQuote").addEventListener("click", loadQuote);

document.getElementById("exportJson").addEventListener("click", async () => {
  try {
    const data = await apiRequest("/api/records");
    const blob = new Blob([JSON.stringify({ semesters: data.records }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "gradewise-records.json"; link.click();
    URL.revokeObjectURL(url);
  } catch (error) { showToast(error.message); }
});

document.getElementById("printReport").addEventListener("click", () => window.print());

refreshAll();
loadQuote();
