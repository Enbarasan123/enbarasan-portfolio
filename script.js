// Add your Power BI Publish to web URLs below after publishing each report.
// Example: churn: "https://app.powerbi.com/view?r=YOUR_PUBLIC_REPORT_TOKEN"
const POWER_BI_REPORTS = {
  churn: "",
  hr: "",
  blinkit: ""
};

const projectDetails = {
  churn: {
    number: "PROJECT / 01",
    title: "Customer Churn Prediction",
    description: "Analyzed customer data to identify customer behavior and churn patterns. SQL and data analysis techniques were used to organize and understand customer information, with a Power BI dashboard presenting customer insights.",
    points: ["Explore customer behavior and churn patterns.", "Use SQL to organize and analyze customer information.", "Present key findings through a Power BI dashboard."]
  },
  hr: {
    number: "PROJECT / 02",
    title: "HR Analytics — Employee Attrition",
    description: "Created a Power BI dashboard to analyze employee attrition and workforce trends across department, job role, age, gender and salary-related information.",
    points: ["Explore employee attrition patterns.", "Compare workforce information across HR categories.", "Present workforce trends using interactive visualizations."]
  },
  blinkit: {
    number: "PROJECT / 03",
    title: "Blinkit Grocery Sales Analysis",
    description: "Analyzed sales and customer-related data to identify business trends and created a Power BI dashboard to present business information effectively.",
    points: ["Review grocery sales and customer-related information.", "Identify business trends in the dataset.", "Communicate findings through dashboard visualizations."]
  },
  flex: {
    number: "PROJECT / 04",
    title: "Flex Fitness System",
    description: "Developed a fitness management web application and worked across frontend, backend and database integration.",
    points: ["Build user-facing interfaces using HTML, CSS and JavaScript.", "Work with Flask for backend functionality.", "Integrate MongoDB as the database."]
  }
};

const modal = document.getElementById("projectModal");
const title = document.getElementById("modalTitle");
const description = document.getElementById("modalDescription");
const points = document.getElementById("modalPoints");
const kicker = document.getElementById("modalKicker");
const placeholder = document.getElementById("embedPlaceholder");
const reportLink = document.getElementById("modalReportLink");

document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.project;
    const project = projectDetails[key];
    if (!project) return;
    kicker.textContent = project.number;
    title.textContent = project.title;
    description.textContent = project.description;
    points.innerHTML = "";
    project.points.forEach(point => {
      const li = document.createElement("li");
      li.textContent = point;
      points.appendChild(li);
    });

    const url = POWER_BI_REPORTS[key];
    if (url && /^https:\/\/app\.powerbi\.com\/(view|reportEmbed)\?/.test(url)) {
      placeholder.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = url;
      iframe.title = project.title + " Power BI report";
      iframe.loading = "lazy";
      iframe.allowFullscreen = true;
      iframe.style.cssText = "width:100%;height:430px;border:0;border-radius:6px;background:#fff";
      placeholder.appendChild(iframe);
      reportLink.hidden = true;
    } else {
      placeholder.innerHTML = 'Live report link not added yet.<br><small>Add your Power BI Publish to web URL in <code>script.js</code> to enable this report.</small>';
      reportLink.hidden = true;
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  placeholder.innerHTML = 'Live report link not added yet.<br><small>Add your Power BI Publish to web URL in <code>script.js</code> to enable this report.</small>';
}
document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
