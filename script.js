function changeTheme() {
    const theme = document.getElementById("themeSelector").value;
    document.body.className = theme;
}

function generateResume() {
    let data = {
        name: document.getElementById("name").value,
        about: document.getElementById("about").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        linkedin: document.getElementById("linkedin").value,
        github: document.getElementById("github").value,
        skills: document.getElementById("skills").value.split(","),
        education: document.getElementById("education").value,
        projects: document.getElementById("projects").value,
        achievements: document.getElementById("achievements").value,
        languages: document.getElementById("languages").value.split(","),
        certificates: document.getElementById("certificates").value,
        template: document.getElementById("template").value
    };

    let resumeDiv = document.getElementById("resume");

    let classicTemplate = `
        <div class="resume-box" id="resumeContent">
            <h2>${data.name}</h2>
            <p><strong>About:</strong> ${data.about}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Phone:</strong> ${data.phone}</p>
            <p><strong>LinkedIn:</strong> ${data.linkedin}</p>
            <p><strong>GitHub:</strong> ${data.github}</p>

            <h3>Skills</h3>
            <ul>${data.skills.map(s => `<li>${s.trim()}</li>`).join("")}</ul>

            <h3>Education</h3>
            <p>${data.education}</p>

            <h3>Projects</h3>
            <p>${data.projects}</p>

            <h3>Achievements</h3>
            <p>${data.achievements}</p>

            <h3>Languages</h3>
            <ul>${data.languages.map(l => `<li>${l.trim()}</li>`).join("")}</ul>

            <h3>Certificates</h3>
            <p>${data.certificates}</p>
        </div>
    `;

    let modernTemplate = `
        <div class="resume-box modern-template" id="resumeContent">
            <h1>${data.name}</h1>
            <p>${data.about}</p>

            <hr>

            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Phone:</strong> ${data.phone}</p>
            <p><strong>LinkedIn:</strong> ${data.linkedin}</p>
            <p><strong>GitHub:</strong> ${data.github}</p>

            <h2>Skills</h2>
            <p>${data.skills.join(", ")}</p>

            <h2>Education</h2>
            <p>${data.education}</p>

            <h2>Projects</h2>
            <p>${data.projects}</p>

            <h2>Achievements</h2>
            <p>${data.achievements}</p>

            <h2>Languages</h2>
            <p>${data.languages.join(", ")}</p>

            <h2>Certificates</h2>
            <p>${data.certificates}</p>
        </div>
    `;

    resumeDiv.innerHTML =
        data.template === "classic" ? classicTemplate : modernTemplate;
}

// ===== Download PDF =====
function downloadPDF() {
    const resumeContent = document.getElementById("resumeContent");
    if (!resumeContent) {
        alert("Please generate your resume first!");
        return;
    }

    const { jsPDF } = window.jspdf;

    html2canvas(resumeContent, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "pt", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("resume.pdf");
    });
}

// ===== ATS Score Checker =====
function checkATS() {
    const keywords = ["javascript","python","html","css","react","node","git","sql","c++","java"];
    let skillsInput = document.getElementById("skills").value.toLowerCase();
    let matched = keywords.filter(kw => skillsInput.includes(kw));
    let score = Math.round((matched.length / keywords.length) * 100);
    document.getElementById("atsScore").innerText = `ATS Score: ${score}%\nMatched Keywords: ${matched.join(", ")}`;
}
