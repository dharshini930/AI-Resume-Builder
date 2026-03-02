const inputs = document.querySelectorAll("input, textarea");

inputs.forEach(input => {
  input.addEventListener("input", updateResume);
});

function updateResume() {

  document.getElementById("r-name").innerText =
    document.getElementById("name").value;

  document.getElementById("r-email").innerText =
    document.getElementById("email").value;

  document.getElementById("r-phone").innerText =
    document.getElementById("phone").value;

  document.getElementById("r-summary").innerText =
    document.getElementById("summary").value;

  document.getElementById("r-education").innerText =
    document.getElementById("education").value;

  document.getElementById("r-experience").innerText =
    document.getElementById("experience").value;

  const skills = document.getElementById("skills").value.split(",");
  const skillsList = document.getElementById("r-skills");
  skillsList.innerHTML = "";

  skills.forEach(skill => {
    if(skill.trim() !== "") {
      const li = document.createElement("li");
      li.innerText = skill.trim();
      skillsList.appendChild(li);
    }
  });

  saveToLocalStorage();
}

// Save Data
function saveToLocalStorage() {
  const data = {
    name: name.value,
    email: email.value,
    phone: phone.value,
    summary: summary.value,
    skills: skills.value,
    education: education.value,
    experience: experience.value
  };

  localStorage.setItem("resumeData", JSON.stringify(data));
}

// Load Data
window.onload = function() {
  const savedData = JSON.parse(localStorage.getItem("resumeData"));

  if(savedData) {
    name.value = savedData.name;
    email.value = savedData.email;
    phone.value = savedData.phone;
    summary.value = savedData.summary;
    skills.value = savedData.skills;
    education.value = savedData.education;
    experience.value = savedData.experience;
    updateResume();
  }
};

// Photo Upload
document.getElementById("photo").addEventListener("change", function(e) {
  const reader = new FileReader();
  reader.onload = function() {
    document.getElementById("r-photo").src = reader.result;
  };
  reader.readAsDataURL(e.target.files[0]);
});

// Template Switch
function changeTemplate(type) {
  const resume = document.getElementById("resume");

  if(type === "modern") {
    resume.style.background = "#2c3e50";
    resume.style.color = "white";
  } else {
    resume.style.background = "white";
    resume.style.color = "black";
  }
}

// Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// Download PDF
function downloadPDF() {
  const element = document.getElementById("resume");
  html2pdf().from(element).save("My_Resume.pdf");
}