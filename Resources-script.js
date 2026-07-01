/******************************************************
 * AMPICS RESOURCES PAGE - EXTERNAL JAVASCRIPT FILE
 * Debugged and Optimized Version
 ******************************************************/

/* ===============================
   🔹 NAVBAR MENU TOGGLE
================================= */
function toggleMenu() {
    document.querySelector(".nav-left")?.classList.toggle("show");
}

/* ===============================
   🔹 DOM ELEMENT REFERENCES
================================= */
const courseSelect = document.getElementById("course");
const semesterSelect = document.getElementById("semester");
const subjectSelect = document.getElementById("subject");
const materialsContainer = document.getElementById("materialsContainer");
const searchInput = document.getElementById("subjectSearch");
const suggestionBox = document.getElementById("suggestionsBox");

let currentFile = "";

/* ===============================
   🔹 COURSE DATABASE
================================= */
const courseDB = {
    bca: {
        sem1: ["BWP", "LDP", "DA", "COA", "OS", "IPL", "CS"],
        sem2: ["AWP", "LDP-II", "DA-II", "SAD", "SEP", "EWS", "SS"],
        sem3: ["test1", "test2", "test3", "test4", "test5", "test6", "test7"],
        sem4: ["OST", "IPP", "ADB", "CN", "ET", "PDS", "EDM"],
        sem5: ["test15", "test16", "test17", "test18", "test19", "test20", "test21"],
        sem6: ["test22", "test23", "test24", "test25", "test26", "test27", "test28"],
        sem7: ["test29", "test30", "test31", "test32", "test33", "test34", "test35"],
        sem8: ["test36", "test37", "test38", "test39", "test40", "test41", "test42"]
    },
    mca: {
        sem1: ["DSA", "SE", "CN", "AI", "DBMS", "OS", "DM"],
        sem2: ["Ml1", "ML2", "Ml3", "AI1", "AI2", "AI3", "DBMS1"],
        sem3: ["test", "test", "test", "test", "test", "DBMS2"],
        sem4: ["test", "test", "test", "test", "test", "DBMS3"]
    }
};

/* ===============================
   🔹 MATERIAL DATABASE
================================= */
const materialsDB = {
    AWP: {
        notes: [
            { 
                name: "HTML5", 
                type: "ppt",
                preview: "https://drive.google.com/file/d/141wxHDn5zeG7j7qXiPuvCpNk11oLAoRg/preview",
                download: "https://drive.google.com/uc?export=download&id=141wxHDn5zeG7j7qXiPuvCpNk11oLAoRg"
            },
            { 
                name: "JavaScript", 
                type: "ppt",
                preview: "https://drive.google.com/file/d/1BSY3VC0zFEfWyy_iVq9cg_dV6J55AOAD/preview",
                download: "https://drive.google.com/uc?export=download&id=1BSY3VC0zFEfWyy_iVq9cg_dV6J55AOAD"
            },
            { 
                name: "CSS3", 
                type: "ppt",
                preview: "https://drive.google.com/file/d/1r2qS3YIyJ0ZXIYn1lAdKfUfHttZ_vuGU/preview",
                download: "https://drive.google.com/uc?export=download&id=1r2qS3YIyJ0ZXIYn1lAdKfUfHttZ_vuGU"
            }
        ],
        docs: [
            { 
                name: "Assignment", 
                type: "doc",
                preview: "https://drive.google.com/file/d/1gTbn15v2xEB5_DyrSzmOiKpE3tdJcVjX/preview",
                download: "https://drive.google.com/uc?export=download&id=1gTbn15v2xEB5_DyrSzmOiKpE3tdJcVjX"
            }
        ],
        others: [
            { 
                name: "Practical List", 
                type: "pdf",
                preview: "https://drive.google.com/file/d/1Yho0JbiGGQBRkfj5jw26M7aI4b0o1m69/preview",   
                download: "https://drive.google.com/uc?export=download&id=1Yho0JbiGGQBRkfj5jw26M7aI4b0o1m69"  
            }
        ]
    },
    EWS: {
        notes: [
            {
                name: "Unit 1",
                type: "ppt",
                preview: "https://drive.google.com/file/d/1BK8k-g_TNI2L9DdXzWtr--NyQrRQQwtK/preview",
                download: "https://drive.google.com/uc?export=download&id=1BK8k-g_TNI2L9DdXzWtr--NyQrRQQwtK"
            },
            {
                name: "Unit 2",
                type: "ppt",
                preview: "https://drive.google.com/file/d/1L0sexbY1Tu7DScVSSVQN939SKSZDM6wC/preview",
                download: "https://drive.google.com/uc?export=download&id=1L0sexbY1Tu7DScVSSVQN939SKSZDM6wC"
            },
            {
                unit: "Unit 3",
                files: [
                    {
                        name: "Part 1",
                        type: "pdf",
                        preview: "https://drive.google.com/file/d/1Y7HjSgSN0udj51qnArqqrkko6D-sZ4Z2/preview",
                        download: "https://drive.google.com/uc?export=download&id=1Y7HjSgSN0udj51qnArqqrkko6D-sZ4Z2"
                    },
                    {
                        name: "Part 2",
                        type: "pdf",
                        preview: "https://drive.google.com/file/d/1Y7HjSgSN0udj51qnArqqrkko6D-sZ4Z2/preview",
                        download: "https://drive.google.com/uc?export=download&id=1Y7HjSgSN0udj51qnArqqrkko6D-sZ4Z2"
                    }
                ]
            },
            {
                name: "Unit 4",
                type: "ppt",
                preview: "https://drive.google.com/file/d/1kfFPquG3Q5rGXRdE6z70B04bpfbLi9WG/preview",
                download: "https://drive.google.com/uc?export=download&id=1kfFPquG3Q5rGXRdE6z70B04bpfbLi9WG"
            },
            {
                name: "Unit 5",
                type: "ppt",
                preview: "https://drive.google.com/file/d/1Z3JhlhprXW3mWHU6AyVHhoxnFFnc5IUZ/preview",
                download: "https://drive.google.com/uc?export=download&id=1Z3JhlhprXW3mWHU6AyVHhoxnFFnc5IUZ"
            }
        ],
        pdfs: [
            {  
                name: "EWS MCQs", 
                type: "pdf",
                preview: "https://drive.google.com/file/d/12PuNH-vQtc7elEYxH9u9qcjcZVZ5yd6M/preview",
                download: "https://drive.google.com/uc?export=download&id=12PuNH-vQtc7elEYxH9u9qcjcZVZ5yd6M" 
            }
        ],
        assignment: [
            {  
                name: "Unit-1", 
                type: "doc",
                preview: "https://drive.google.com/file/d/1pxtb5kZF5JcMc0HWFtkReg4Od97c3n_iDEKpFdKgyic/preview",
                download: "https://drive.google.com/uc?export=download&id=1pxtb5kZF5JcMc0HWFtkReg4Od97c3n_iDEKpFdKgyic" 
            },
            {  
                name: "Unit-2", 
                type: "doc",
                preview: "https://drive.google.com/file/d/1bygHW2joKvjnr-Y_X01mwDTL_xjT0mS9QRHeJz2-G1M/preview",
                download: "https://drive.google.com/uc?export=download&id=1bygHW2joKvjnr-Y_X01mwDTL_xjT0mS9QRHeJz2-G1M" 
            },
            {  
                name: "Unit-3", 
                type: "doc",
                preview: "https://drive.google.com/file/d/1q_O59pOrwGWk53sjao1IFu234heP10AvYFJdn8vPkP8/preview",
                download: "https://drive.google.com/uc?export=download&id=1q_O59pOrwGWk53sjao1IFu234heP10AvYFJdn8vPkP8" 
            },
            {  
                name: "Unit-4", 
                type: "doc",
                preview: "https://drive.google.com/file/d/1_nfoWb10m9imbxR_hxE061JtII56tKfX3qT2UNYN-kk/preview",
                download: "https://drive.google.com/uc?export=download&id=1_nfoWb10m9imbxR_hxE061JtII56tKfX3qT2UNYN-kk" 
            },
            {  
                name: "Unit-5", 
                type: "doc",
                preview: "https://drive.google.com/file/d/190ovwTx4B2HPtjB-bOdcBg3wJBvdPijWyiWpxLuPu3Q/preview",
                download: "https://drive.google.com/uc?export=download&id=190ovwTx4B2HPtjB-bOdcBg3wJBvdPijWyiWpxLuPu3Q" 
            }
        ],
        docs: [],
        others: [
            {
                name: "Important Questions For Exam",
                type: "pdf",
                preview: "https://drive.google.com/file/d/1IpFXFYk6jsaIJoW6TAK3z6-0F_jCxWhe/preview",
                download: "https://drive.google.com/uc?export=download&id=1IpFXFYk6jsaIJoW6TAK3z6-0F_jCxWhe"
            },
            {
                name: "Types of Sentences",
                type: "pdf",
                preview: "https://drive.google.com/file/d/1-eGbYrVVM7lbgOC3wHapkQTbvfVCokBc/preview",
                download: "https://drive.google.com/uc?export=download&id=1-eGbYrVVM7lbgOC3wHapkQTbvfVCokBc"
            }
        ]
    }
};

/* ===============================
   🔹 AUTO SELECT SUBJECT FROM SEARCH
================================= */
function selectSubjectFromSearch(subject) {
    suggestionBox.style.display = "none";
    searchInput.value = subject;

    for (let course in courseDB) {
        for (let sem in courseDB[course]) {
            if (courseDB[course][sem].includes(subject)) {
                courseSelect.value = course;
                courseSelect.dispatchEvent(new Event("change"));

                setTimeout(() => {
                    semesterSelect.value = sem;
                    semesterSelect.dispatchEvent(new Event("change"));

                    setTimeout(() => {
                        subjectSelect.value = subject;
                        subjectSelect.dispatchEvent(new Event("change"));
                    }, 200);
                }, 200);
                return;
            }
        }
    }
}

/* ===============================
   🔹 COURSE CHANGE EVENT
================================= */
courseSelect.addEventListener("change", function() {
    semesterSelect.innerHTML = '<option value="">Select Semester</option>';
    subjectSelect.innerHTML = '<option value="">Select Subject</option>';
    subjectSelect.disabled = true;

    if (!this.value) {
        semesterSelect.disabled = true;
        materialsContainer.innerHTML = "<p style='text-align:center;color:#666;'>Please select a course, semester, and subject.</p>";
        return;
    }

    semesterSelect.disabled = false;
    const semesters = courseDB[this.value];

    for (let sem in semesters) {
        semesterSelect.innerHTML += `<option value="${sem}">${sem.toUpperCase()}</option>`;
    }

    materialsContainer.innerHTML = "<p style='text-align:center;color:#666;'>Select semester & subject</p>";
});

/* ===============================
   🔹 SEMESTER CHANGE EVENT
================================= */
semesterSelect.addEventListener("change", function() {
    subjectSelect.innerHTML = '<option value="">Select Subject</option>';
    
    const course = courseSelect.value;
    const semester = this.value;

    if (!semester) {
        subjectSelect.disabled = true;
        return;
    }

    subjectSelect.disabled = false;
    const subjects = courseDB[course]?.[semester] || [];

    subjects.forEach(sub => {
        subjectSelect.innerHTML += `<option value="${sub}">${sub}</option>`;
    });

    materialsContainer.innerHTML = "<p style='text-align:center;color:#666;'>Select subject to view materials</p>";
});

/* ===============================
   🔹 SUBJECT CHANGE EVENT
================================= */
subjectSelect.addEventListener("change", function() {
    const course = courseSelect.value;
    const semester = semesterSelect.value;
    const subject = this.value;

    if (!course || !semester || !subject) {
        materialsContainer.innerHTML = "<p>Please complete selection.</p>";
        return;
    }

    materialsContainer.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            Loading materials...
        </div>
    `;

    const data = materialsDB[subject];

    setTimeout(() => {
        if (!data || Object.keys(data).length === 0) {
            materialsContainer.innerHTML = `
                <div class="no-data">
                    <span class="material-symbols-rounded">cloud_off</span>
                    <p>Materials will be uploaded soon.</p>
                </div>
            `;
            return;
        }

        materialsContainer.innerHTML = "";

        // Only create sections that have items
        if (data.notes?.length) createSection("📄 Notes", data.notes);
        if (data.assignment?.length) createSection("📝 Assignment", data.assignment);
        if (data.pdfs?.length) createSection("📑 PDF Files", data.pdfs);
        if (data.others?.length) createSection("📚 Extra Materials", data.others);
        if (data.docs?.length) createSection("📝 DOCX Files", data.docs);
    }, 1000);
});

/* ===============================
   🔹 FILE ICON HELPER
================================= */
function getFileIcon(file) {
    if (!file || !file.type) return "description";
    
    const type = file.type.toLowerCase();
    if (type === "pdf") return "picture_as_pdf";
    if (type === "doc" || type === "docx") return "article";
    if (type === "ppt" || type === "pptx") return "slideshow";
    if (type === "xls" || type === "xlsx") return "table_chart";
    
    return "description";
}

/* ===============================
   🔹 CREATE FILE ROW
================================= */
function createFileRow(file) {
    if (!file || !file.name) return document.createElement("div");

    const row = document.createElement("div");
    row.className = "file-row";

    const icon = getFileIcon(file);
    const safeName = file.name.replace(/'/g, "\\'");
    const safePreview = file.preview || "";
    const safeDownload = file.download || "";

    row.innerHTML = `
        <div class="file-icon">
            <span class="material-symbols-rounded">${icon}</span>
            <strong>${file.name}</strong>
        </div>
        <div class="file-actions">
            <button onclick="previewFile('${safePreview}', '${safeName}', '${safeDownload}')" ${!safePreview ? 'disabled' : ''}>
                Preview
            </button>
            <button onclick="downloadFile('${safeDownload}')" ${!safeDownload ? 'disabled' : ''}>
                Download
            </button>
        </div>
    `;

    return row;
}

/* ===============================
   🔹 CREATE MATERIAL SECTIONS
================================= */
function createSection(title, items) {
    if (!items || items.length === 0) return;

    const box = document.createElement("div");
    box.className = "material-box";

    const header = document.createElement("div");
    header.className = "material-title";
    header.textContent = title;

    const content = document.createElement("div");
    content.className = "material-content active";

    header.onclick = () => content.classList.toggle("active");

    box.appendChild(header);
    box.appendChild(content);
    materialsContainer.appendChild(box);

    items.forEach(item => {
        if (item?.files && Array.isArray(item.files)) {
            // Unit with multiple files
            const unitBox = document.createElement("div");
            unitBox.className = "unit-box";

            const unitHeader = document.createElement("div");
            unitHeader.className = "unit-title";
            unitHeader.textContent = item.unit || "Unit";

            const unitContent = document.createElement("div");
            unitContent.className = "unit-content";

            unitHeader.onclick = () => unitContent.classList.toggle("active");

            item.files.forEach(file => {
                if (file?.name) {
                    unitContent.appendChild(createFileRow(file));
                }
            });

            unitBox.appendChild(unitHeader);
            unitBox.appendChild(unitContent);
            content.appendChild(unitBox);
        } 
        else if (item?.name && (item.preview || item.download)) {
            // Single file
            content.appendChild(createFileRow(item));
        }
    });
}

/* ===============================
   🔹 FILE ACTIONS
================================= */
function downloadFile(url) {
    if (!url) {
        alert("Download not available");
        return;
    }
    window.open(url, "_blank");
}

function previewFile(url, name = "File Preview", downloadUrl = null) {
    if (!url) {
        alert("Preview not available");
        return;
    }

    currentFile = downloadUrl || url;
    let previewURL = url;

    // Handle Google Drive links
    if (url.includes("drive.google.com")) {
        // Extract file ID if needed
        const fileIdMatch = url.match(/[-\w]{25,}/);
        if (fileIdMatch) {
            previewURL = `https://drive.google.com/file/d/${fileIdMatch[0]}/preview`;
        } else {
            previewURL = url.replace(/\/view$|\/edit$/, "/preview");
        }
    }

    // Fallback viewer for non-preview URLs
    if (!previewURL.includes("/preview") && !previewURL.includes("embedded")) {
        previewURL = "https://docs.google.com/gview?embedded=true&url=" + encodeURIComponent(url);
    }

    const frame = document.getElementById("previewFrame");
    if (frame) {
        frame.src = previewURL;
    }

    setTimeout(() => frame?.focus(), 300);

    const title = document.querySelector(".preview-toolbar span");
    if (title) title.innerText = name;

    const modal = document.getElementById("previewModal");
    if (modal) {
        modal.style.display = "block";
        document.body.style.overflow = "hidden";
    }
}

function closePreview() {
    const modal = document.getElementById("previewModal");
    const frame = document.getElementById("previewFrame");
    
    if (modal) modal.style.display = "none";
    if (frame) frame.src = "";
    
    document.body.style.overflow = "auto";
}

/* ===============================
   🔹 MODAL EVENTS
================================= */
window.onclick = function(event) {
    const modal = document.getElementById("previewModal");
    if (event.target === modal) closePreview();
};

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") closePreview();
});

/* ===============================
   🔹 SEARCH SYSTEM
================================= */
function getAllSubjects() {
    const all = [];
    for (let course in courseDB) {
        for (let sem in courseDB[course]) {
            all.push(...courseDB[course][sem]);
        }
    }
    return [...new Set(all)];
}

const allSubjects = getAllSubjects();

searchInput.addEventListener("input", function() {
    const value = this.value.toLowerCase().trim();
    suggestionBox.innerHTML = "";

    if (!value) {
        suggestionBox.style.display = "none";
        return;
    }

    const matches = allSubjects
        .filter(sub => sub.toLowerCase().includes(value))
        .slice(0, 5);

    if (matches.length === 0) {
        suggestionBox.innerHTML = "<div class='suggestion-item disabled'>No results</div>";
        suggestionBox.style.display = "block";
        return;
    }

    matches.forEach(sub => {
        const div = document.createElement("div");
        div.className = "suggestion-item";
        div.textContent = sub;
        div.onclick = () => selectSubjectFromSearch(sub);
        suggestionBox.appendChild(div);
    });

    suggestionBox.style.display = "block";
});

// Close suggestions when clicking outside
document.addEventListener("click", function(event) {
    if (!searchInput?.contains(event.target) && !suggestionBox?.contains(event.target)) {
        suggestionBox.style.display = "none";
    }
});