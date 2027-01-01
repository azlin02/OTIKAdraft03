
window.addEventListener("load", function() {

    const splash = document.querySelector(".splash-screen");

    if (splash) {

        console.log("VELIX Splash Screen Loaded!");

        setTimeout(function() {
            window.location.href = "welcome.html";
        }, 3000);

    }

});


// WELCOME SCREEN

function startGame() {
    window.location.href = "sign-in.html";
}

function showAbout() {
    alert(
        "VELIX is an interactive visual therapy " +
        "application designed for children with dyslexia."
    );
}


// MAIN MENU

function openActivity(activity) {

    alert(
        "You selected: " + activity +
        "\nThis activity will be developed soon!"
    );

}

function showProgress() {
    alert("Progress and learning records will be available here.");
}

function showGuide() {
    alert("Welcome to the VELIX user guide!");
}

function showSettings() {
    alert("Settings will be available here.");
}


/* =================================
   VELIX USER SIGN IN SYSTEM
================================= */

// DEMO ACCOUNT
const therapistAccount = {
    email: "therapist@velix.com",
    password: "velix123"
};

// DEMO CHILD PROFILE
// Untuk ujian awal sahaja
if (!localStorage.getItem("velixPlayers")) {

    const demoPlayers = [
        {
            id: "VEL001",
            name: "Demo Player",
            age: 8,
            therapist: "Demo Therapist"
        }
    ];

    localStorage.setItem(
        "velixPlayers",
        JSON.stringify(demoPlayers)
    );
}


// SELECT USER TYPE
function selectUser(type) {

    const therapistForm =
        document.getElementById("therapistForm");

    const childForm =
        document.getElementById("childForm");

    const therapistOption =
        document.getElementById("therapistOption");

    const childOption =
        document.getElementById("childOption");

    const message =
        document.getElementById("signinMessage");

    if (!therapistForm || !childForm) return;

    message.textContent = "";

    if (type === "therapist") {

        therapistForm.style.display = "flex";
        childForm.style.display = "none";

        therapistOption.classList.add("active");
        childOption.classList.remove("active");

    } else {

        therapistForm.style.display = "none";
        childForm.style.display = "flex";

        childOption.classList.add("active");
        therapistOption.classList.remove("active");

    }

}


// THERAPIST SIGN IN
const therapistForm =
    document.getElementById("therapistForm");

if (therapistForm) {
    therapistForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document
            .getElementById("therapistEmail")
            .value.trim().toLowerCase();

        const password = document
            .getElementById("therapistPassword")
            .value;

        const message = document.getElementById("signinMessage");

        // Get registered therapist accounts
        const therapists = JSON.parse(
            localStorage.getItem("velixTherapists") || "[]"
        );

        // Check demo account
        let account = null;

        if (
            email === therapistAccount.email &&
            password === therapistAccount.password
        ) {
            account = {
                name: "Demo Therapist",
                email: email
            };
        } else {
            // Check registered account
            account = therapists.find(function(therapist) {
                return therapist.email === email &&
                       therapist.password === password;
            });
        }

        if (account) {

            localStorage.setItem("velixUser", JSON.stringify({
                role: "therapist",
                name: account.name,
                email: account.email
            }));

            window.location.href = "therapist-dashboard.html";

        } else {

            message.style.color = "#D65C75";
            message.textContent =
                "Incorrect email or password. Please try again.";

        }
    });
}


// CHILD SIGN IN
const childForm =
    document.getElementById("childForm");

if (childForm) {

    childForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const playerID =
            document.getElementById("playerID")
            .value.trim().toUpperCase();

        const message =
            document.getElementById("signinMessage");

        const players = JSON.parse(
            localStorage.getItem("velixPlayers") || "[]"
        );

        const player = players.find(function(item) {
            return item.id.toUpperCase() === playerID;
        });

        if (player) {

            localStorage.setItem(
                "velixUser",
                JSON.stringify({
                    role: "child",
                    playerID: player.id,
                    name: player.name,
                    age: player.age,
                    therapist: player.therapist
                })
            );

            alert(
                "Welcome, " + player.name +
                "! Let's start playing!"
            );

            window.location.href = "main-menu.html";

        } else {

            message.style.color = "#D65C75";

            message.textContent =
                "Player ID not found. Please check with your therapist.";

        }

    });

}
document.addEventListener("DOMContentLoaded", function () {

    const greeting = document.getElementById("studentGreeting");
    const currentUser = JSON.parse(localStorage.getItem("velixUser"));

    if (greeting && currentUser && currentUser.role === "child") {
        greeting.textContent = `HELLO, ${currentUser.name.toUpperCase()}!`;
    }

});


/* ==============================
   THERAPIST DASHBOARD
============================== */

// Pastikan pengguna ialah ahli terapi
document.addEventListener("DOMContentLoaded", function () {

    const dashboard = document.querySelector(".therapist-page");

    if (!dashboard) return;

    const user = JSON.parse(localStorage.getItem("velixUser"));

    if (!user || user.role !== "therapist") {
        window.location.href = "sign-in.html";
        return;
    }

    document.getElementById("therapistName").textContent =
        user.name || "Therapist";

    displayStudents();
});


function displayStudents() {

    const allStudents = JSON.parse(
    localStorage.getItem("velixPlayers") || "[]"
);
    const user = JSON.parse(
        localStorage.getItem("velixUser") || "null"
    );

    const list = document.getElementById("studentList");

    if (!list) return;

    if (!user || user.role !== "therapist" || !user.email) {
        list.innerHTML = "<p>Please sign in as a therapist.</p>";
        return;
    }

    // Only show students belonging to the logged-in therapist
    const students = allStudents.filter(function(student) {
        return student.therapistEmail &&
            student.therapistEmail.toLowerCase() ===
            user.email.toLowerCase();
    });

    document.getElementById("totalStudents").textContent =
        students.length;

    list.innerHTML = "";

    if (students.length === 0) {
        list.innerHTML = "<p>No students registered yet.</p>";
        return;
    }

    students.forEach(function(student) {

        const card = document.createElement("div");
        card.className = "student-card";

        const details = document.createElement("div");
        const name = document.createElement("h3");
        const playerID = document.createElement("p");
        const age = document.createElement("p");

        name.textContent = student.name;
        playerID.className = "student-id";
        playerID.textContent = student.id;
        age.textContent = "Age: " + student.age;

        details.append(name, playerID, age);

        const button = document.createElement("button");
        button.textContent = "View Records";

        button.addEventListener("click", function() {
            window.location.href =
                "activity-record.html?studentId=" +
                encodeURIComponent(student.id);
        });

        card.append(details, button);
        list.appendChild(card);
    });
}


function openStudentForm() {
    document.getElementById("studentForm").style.display = "block";
}

function closeStudentForm() {
    document.getElementById("studentForm").style.display = "none";
}

function addStudent() {

    const name = document.getElementById("newStudentName")
        .value.trim();

    const age = Number(document.getElementById("newStudentAge").value);

    if (!name || !Number.isInteger(age) || age < 1 || age > 18) {
        alert("Please enter a valid student name and age (1–18).");
        return;
    }

    const students = getStudents();

    const nextNumber = students.reduce(function(max, student) {
        const match = String(student.id).match(/^VEL(\d+)$/);
        return match ? Math.max(max, Number(match[1])) : max;
    }, 0) + 1;

    const playerID = "VEL" + String(nextNumber).padStart(3, "0");

    students.push({
        id: playerID,
        name: name,
        age: age,
        therapist: "Demo Therapist"
    });

    localStorage.setItem("velixPlayers", JSON.stringify(students));

    document.getElementById("newStudentName").value = "";
    document.getElementById("newStudentAge").value = "";

    closeStudentForm();
    displayStudents();

    alert("Student registered successfully!\nPlayer ID: " + playerID);
}

function showStudentSection() {
    document.getElementById("studentSection").style.display = "block";
    document.getElementById("recordsSection").style.display = "none";
}

function showRecordsSection() {
    window.location.href = "activity-record.html";
}

function logoutUser() {
    localStorage.removeItem("velixUser");
    window.location.href = "sign-in.html";
}

/* ==============================
   VELIX STUDENTS PAGE
============================== */

document.addEventListener("DOMContentLoaded", function () {

    const page = document.querySelector(".students-page");

    if (!page) return;

    const user = JSON.parse(localStorage.getItem("velixUser"));

    if (!user || user.role !== "therapist") {
        window.location.href = "sign-in.html";
        return;
    }

    document.getElementById("studentTherapistName").textContent =
        user.name || "Therapist";

    renderStudentDirectory();
});

function openNewStudentForm() {
    document.getElementById("newStudentForm").style.display = "block";
}

function closeNewStudentForm() {
    document.getElementById("newStudentForm").style.display = "none";
}

function registerNewStudent() {

    const name = document.getElementById("studentNameInput")
        .value.trim();

    const age = Number(
        document.getElementById("studentAgeInput").value
    );

    if (!name || !Number.isInteger(age) || age < 1 || age > 18) {
        alert("Please enter a valid student name and age (1–18).");
        return;
    }

    const user = JSON.parse(
        localStorage.getItem("velixUser") || "null"
    );

    if (!user || user.role !== "therapist" || !user.email) {
        alert("Therapist account not found. Please sign in again.");
        return;
    }

    const students =
        JSON.parse(localStorage.getItem("velixPlayers")) || [];

    const nextNumber = students.reduce(function(max, student) {
        const match = String(student.id).match(/^VEL(\d+)$/);
        return match ? Math.max(max, Number(match[1])) : max;
    }, 0) + 1;

    const playerID = "VEL" +
        String(nextNumber).padStart(3, "0");

    const newStudent = {
        id: playerID,
        name: name,
        age: age,
        therapist: user.name || user.email,
        therapistEmail: user.email.toLowerCase(),
        photo: selectedStudentPhoto,
        registrationDate: new Date().toISOString()
    };

    try {

        students.push(newStudent);

        localStorage.setItem(
            "velixPlayers",
            JSON.stringify(students)
        );

    } catch (error) {
        alert("Unable to save this profile. Please use a smaller image.");
        return;
    }

    document.getElementById("studentNameInput").value = "";
    document.getElementById("studentAgeInput").value = "";
    document.getElementById("studentPhotoInput").value = "";

    selectedStudentPhoto = "";

    document.getElementById("profilePreview").innerHTML =
        "<span>👤</span>";

    closeNewStudentForm();
    renderStudentDirectory();

    alert(
        "Student registered successfully!\nPlayer ID: " + playerID
    );
}



function renderStudentDirectory() {

    const allStudents =
        JSON.parse(localStorage.getItem("velixPlayers")) || [];

    const user = JSON.parse(
        localStorage.getItem("velixUser") || "null"
    );

    const directory =
        document.getElementById("studentDirectory");

    if (!directory) return;

    if (!user || user.role !== "therapist" || !user.email) {
        directory.innerHTML =
            '<p class="empty-students">Please sign in as a therapist.</p>';
        return;
    }

    // Only display students registered by this therapist
    const students = allStudents.filter(function(student) {
        return student.therapistEmail &&
            student.therapistEmail.toLowerCase() ===
            user.email.toLowerCase();
    });

    document.getElementById("studentTotalCount").textContent =
        students.length;

    directory.innerHTML = "";

    if (students.length === 0) {
        directory.innerHTML =
            '<p class="empty-students">No students registered yet.</p>';
        return;
    }

    students.forEach(function(student) {

        const card = document.createElement("div");
        card.className = "directory-card";

        const info = document.createElement("div");
        info.className = "directory-student-info";

        if (student.photo) {
            const photo = document.createElement("img");
            photo.src = student.photo;
            photo.alt = "Student profile picture";
            photo.className = "directory-avatar";
            info.appendChild(photo);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "directory-avatar-placeholder";
            placeholder.textContent = "👤";
            info.appendChild(placeholder);
        }

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = student.name;

        const id = document.createElement("p");
        id.className = "student-id";
        id.textContent = "Player ID: " + student.id;

        const age = document.createElement("p");
        age.textContent = "Age: " + student.age;

        details.append(name, id, age);
        info.appendChild(details);

        const actions = document.createElement("div");
        actions.className = "directory-actions";

        const viewButton = document.createElement("button");
        viewButton.textContent = "View Profile";

        viewButton.onclick = function() {
            window.location.href =
                "student-profile.html?id=" +
                encodeURIComponent(student.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-student-btn";

        deleteButton.onclick = function() {
            deleteStudentProfile(student.id);
        };

        actions.append(viewButton, deleteButton);

        card.append(info, actions);
        directory.appendChild(card);
    });
}


function searchStudentList() {

    const search = document.getElementById("studentSearchInput")
        .value.toLowerCase().trim();

    const cards = document.querySelectorAll(".directory-card");

    cards.forEach(function(card) {
        const content = card.textContent.toLowerCase();

        card.style.display =
            content.includes(search) ? "block" : "none";
    });
}

function deleteStudentProfile(playerID) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student profile?"
    );

    if (!confirmDelete) return;

    let students =
        JSON.parse(localStorage.getItem("velixPlayers")) || [];

    students = students.filter(function(student) {
        return student.id !== playerID;
    });

    localStorage.setItem(
        "velixPlayers",
        JSON.stringify(students)
    );

    renderStudentDirectory();

    alert("Student profile deleted.");
}

function logoutStudentPage() {
    localStorage.removeItem("velixUser");
    window.location.href = "sign-in.html";
}

/* ==============================
   STUDENT PROFILE PHOTO
============================== */

let selectedStudentPhoto = "";

function previewStudentPhoto(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        event.target.value = "";
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2MB.");
        event.target.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

        selectedStudentPhoto = e.target.result;

        document.getElementById("profilePreview").innerHTML =
            `<img src="${selectedStudentPhoto}" alt="Student profile">`;
    };

    reader.readAsDataURL(file);
}

/* =================================
   VELIX STUDENT GAME SESSIONS
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("studentGameSessions");

    if (!container) return;

    const user = JSON.parse(
        localStorage.getItem("velixUser") || "null"
    );

    if (!user || user.role !== "child") {
        container.innerHTML = `
            <div class="no-game-session">
                <h3>Please sign in as a student.</h3>
            </div>
        `;
        return;
    }

    const sessions = JSON.parse(
        localStorage.getItem("velixGameSessions") || "[]"
    );

    // Cari sesi untuk pelajar yang sedang log masuk
    const mySessions = sessions.filter(function(session) {
        return String(session.studentId).trim().toUpperCase() ===
               String(user.playerID).trim().toUpperCase() &&
               session.status === "pending";
    });

    container.innerHTML = "";

    if (mySessions.length === 0) {

        container.innerHTML = `
            <div class="no-game-session">
                <h3>🎮 No Game Session Yet</h3>
                <p>Belum ada permainan yang disediakan.</p>
                <p>Sila tunggu therapist menyediakan sesi permainan anda!</p>
            </div>
        `;

        console.log("VELIX: All sessions:", sessions);
        console.log("VELIX: Current student:", user.playerID);

        return;
    }

    mySessions.forEach(function(session) {

        const card = document.createElement("div");
        card.className = "game-session-card";

        const status = document.createElement("span");
        status.className = "session-status";
        status.textContent = "🌟 READY TO PLAY";

        const title = document.createElement("h3");
        title.textContent = session.categoryName;

        const student = document.createElement("p");
        student.textContent = "👤 " + session.studentName;

        const level = document.createElement("p");
        level.textContent = "⭐ Level " + session.level;

        const questions = document.createElement("p");
        questions.textContent =
            "📝 " + session.totalQuestions + " Questions";

        const button = document.createElement("button");
        button.className = "start-session-btn";
        button.textContent = "START GAME ▶";

        button.addEventListener("click", function() {

            window.location.href =
                "game-play.html?sessionId=" +
                encodeURIComponent(session.sessionId);

        });

        card.append(
            status,
            title,
            student,
            level,
            questions,
            button
        );

        container.appendChild(card);

    });

});

/* =================================
   STUDENT GAME SESSIONS
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("studentGameSessions");

    if (!container) return;

    const user = JSON.parse(
        localStorage.getItem("velixUser") || "null"
    );

    if (!user || user.role !== "child") {
        container.textContent = "Please sign in as a student.";
        return;
    }

    const sessions = JSON.parse(
        localStorage.getItem("velixGameSessions") || "[]"
    );

    const mySessions = sessions.filter(function(session) {
        return session.studentId === user.playerID &&
               session.status === "pending";
    });

    container.innerHTML = "";

    if (mySessions.length === 0) {

        container.innerHTML = `
            <div class="activity-card">
                <div class="activity-icon">🎮</div>
                <h3>No Game Session Yet</h3>
                <p>Your therapist has not prepared a game session.</p>
            </div>
        `;

        return;
    }

    mySessions.forEach(function(session) {

        const card = document.createElement("div");
        card.className = "activity-card visual-card";

        const title = document.createElement("h3");
        title.textContent = session.categoryName;

        const level = document.createElement("p");
        level.textContent = "Level: " + session.level;

        const questions = document.createElement("p");
        questions.textContent =
            "Questions: " + session.totalQuestions;

        const startButton = document.createElement("button");
        startButton.className = "action-btn primary";
        startButton.textContent = "START GAME ▶";

        startButton.addEventListener("click", function() {

            window.location.href =
                "game-play.html?sessionId=" +
                encodeURIComponent(session.sessionId);

        });

        card.append(title, level, questions, startButton);

        container.appendChild(card);

    });

});

/* =================================
   DISPLAY STUDENT GAME SESSIONS
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("studentGameSessions");

    if (!container) return;

    const user = JSON.parse(
        localStorage.getItem("velixUser") || "null"
    );

    if (!user || user.role !== "child") {
        container.innerHTML = "<p>Please sign in as a student.</p>";
        return;
    }

    const sessions = JSON.parse(
        localStorage.getItem("velixGameSessions") || "[]"
    );

    const mySessions = sessions.filter(function(session) {
        return session.studentId === user.playerID &&
               session.status === "pending";
    });

    container.innerHTML = "";

    if (mySessions.length === 0) {
        container.innerHTML = `
            <div class="no-game-session">
                <h3>🎮 No Game Session Yet</h3>
                <p>Belum ada permainan yang disediakan oleh therapist.</p>
            </div>
        `;
        return;
    }

    mySessions.forEach(function(session) {

        const card = document.createElement("div");
        card.className = "game-session-card";

        card.innerHTML = `
            <div class="session-status">READY TO PLAY</div>
            <h3>${session.categoryName}</h3>
            <p>👤 ${session.studentName}</p>
            <p>⭐ Level ${session.level}</p>
            <p>📝 ${session.totalQuestions} Questions</p>
        `;

        const button = document.createElement("button");
        button.className = "start-session-btn";
        button.textContent = "START GAME ▶";

        button.addEventListener("click", function() {
            window.location.href =
                "game-play.html?sessionId=" +
                encodeURIComponent(session.sessionId);
        });

        card.appendChild(button);
        container.appendChild(card);

    });

});
