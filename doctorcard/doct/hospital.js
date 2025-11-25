// 🏠 Home Page
function initHomePage() {
  window.onload = () => {
    console.log("Welcome to CityCare Hospital!");
    // You could also show a banner or rotate health tips here
  };
}

// 🏥 Departments / Specialist Page
function initDepartmentsPage() {
  const buttons = document.querySelectorAll(".doctcard button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert(`You selected ${btn.textContent}`);
    });
  });
}

// 👨‍⚕️ Doctor Details Page
function initDoctorDetailsPage() {
  const doctorCards = document.querySelectorAll(".doct1");
  doctorCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.boxShadow = "0 0 20px green";
    });
    card.addEventListener("mouseleave", () => {
      card.style.boxShadow = "0 0 10px gray";
    });
  });
}

// 🔐 Login Page
function initLoginPage() {
  const form = document.querySelector(".form-box");
  if (!form) return;

  form.addEventListener("submit", function(e) {
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;
    if (!email || !password) {
      e.preventDefault();
      alert("Please enter both email and password.");
    }
  });
}

// 📅 Book Appointment Page
function initAppointmentPage() {
  const form = document.getElementById("appointmentForm");
  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = form.querySelector('input[placeholder="Full Name"]').value;
    const doctor = form.querySelectorAll("select")[1].value;
    const date = form.querySelector('input[type="date"]').value;
    alert(`Appointment booked for ${name} with ${doctor} on ${date}`);
  });
}

// 📖 About Us Page
function initAboutPage() {
  const aboutSection = document.querySelector(".aboutus");
  if (!aboutSection) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      aboutSection.style.backgroundColor = "#e0f7fa";
    }
  });
}

// 🧠 Page Initializer
function initPage() {
  const path = window.location.pathname;

  if (path.includes("homepage")) initHomePage();
  else if (path.includes("depertment")) initDepartmentsPage();
  else if (path.includes("doctorsdetails")) initDoctorDetailsPage();
  else if (path.includes("loginpage")) initLoginPage();
  else if (path.includes("bookAppointment")) initAppointmentPage();
  else if (path.includes("about")) initAboutPage();
}

// 🚀 Start
document.addEventListener("DOMContentLoaded", initPage);
