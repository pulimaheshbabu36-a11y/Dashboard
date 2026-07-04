const API_URL = "http://localhost:5000/api";

const token = localStorage.getItem("token");
const role = localStorage.getItem("role");
const name = localStorage.getItem("name");

const content = document.getElementById("content");
const loading = document.getElementById("loading");
const adminLink = document.getElementById("adminLink");
const logoutBtn = document.getElementById("logoutBtn");

// Check Login
if (!token) {
    window.location.href = "index.html";
}

// Hide Admin Panel for normal users
if (role !== "admin") {
    adminLink.style.display = "none";
}

// Loading
function showLoading() {
    loading.innerHTML = "<h3>Loading...</h3>";
}

function hideLoading() {
    loading.innerHTML = "";
}

// ---------------- HOME ----------------

function showHome() {

    content.innerHTML = `
        <h1>Welcome, ${name}</h1>

        <h3>Role : ${role.toUpperCase()}</h3>

        <br>

        <div class="cards">

            <div class="info-card">
                <h3>Total Tasks</h3>
                <p>12</p>
            </div>

            <div class="info-card">
                <h3>Completed</h3>
                <p>8</p>
            </div>

            <div class="info-card">
                <h3>Pending</h3>
                <p>4</p>
            </div>

        </div>
    `;
}

// ---------------- PROFILE ----------------

async function showProfile() {

    showLoading();

    try {

        const response = await fetch(`${API_URL}/user/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const user = await response.json();

        hideLoading();

        content.innerHTML = `
            <h1>My Profile</h1>

            <br>

            <h3>Name : ${user.name}</h3>

            <h3>Email : ${user.email}</h3>

            <h3>Role : ${user.role}</h3>

            <h3>Joined :
            ${new Date(user.createdAt).toLocaleDateString()}
            </h3>
        `;

    } catch {

        hideLoading();

        content.innerHTML = "<h2>Unable to load profile.</h2>";

    }

}

// ---------------- TASKS ----------------

async function showTasks() {
  showLoading();

  try {
    const response = await fetch(`${API_URL}/tasks`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const tasks = await response.json();

    hideLoading();

    let html = `
      <h1>My Tasks</h1>
      <br>

      <input id="taskInput" placeholder="New Task">
      <button onclick="addTask()">Add Task</button>

      <br><br>
    `;

    tasks.forEach(task => {
      html += `
        <div class="info-card">
          <h3>${task.title}</h3>
          <p>Status : ${task.status}</p>

          <button onclick="completeTask('${task._id}')">
            Mark Complete
          </button>

          <button onclick="editTask('${task._id}', '${task.title}')">
            Edit
          </button>

          <button onclick="deleteTask('${task._id}')">
            Delete
          </button>
        </div>
        <br>
      `;
    });

    content.innerHTML = html;

  } catch {
    hideLoading();
    content.innerHTML = "<h2>Unable to load tasks.</h2>";
  }
}

// ---------------- ADD TASK ----------------

async function addTask() {

    const title = document.getElementById("taskInput").value;

    if (!title) {

        alert("Enter Task");

        return;

    }

    await fetch(`${API_URL}/tasks`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },

        body: JSON.stringify({ title })

    });

    showTasks();

}

// ---------------- DELETE TASK ----------------

async function deleteTask(id) {

    await fetch(`${API_URL}/tasks/${id}`, {

        method: "DELETE",

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

    showTasks();

}

// ---------------- ADMIN PANEL ----------------

async function showAdmin() {
  if (role !== "admin") return;

  showLoading();

  try {
    const response = await fetch(`${API_URL}/user/users`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const users = await response.json();

    hideLoading();

    let html = `
      <h1>Admin Panel</h1>
      <br>
    `;

    users.forEach(user => {
      html += `
        <div class="info-card">
          <h3>${user.name}</h3>
          <p>Email: ${user.email}</p>
          <p>Role: ${user.role}</p>

          <button onclick="deleteUser('${user._id}')">
            Delete User
          </button>

          ${
            user.role !== "admin"
              ? `<button onclick="makeAdmin('${user._id}')">
                   Make Admin
                 </button>`
              : ""
          }
        </div>
        <br>
      `;
    });

    content.innerHTML = html;

  } catch {
    hideLoading();
    content.innerHTML = "<h2>Unable to load users.</h2>";
  }
}

// ---------------- LOGOUT ----------------

logoutBtn.onclick = () => {

    localStorage.clear();

    window.location.href = "index.html";

};

// Default page
showHome();
async function completeTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      status: "completed"
    })
  });

  showTasks();
}

async function editTask(id, oldTitle) {
  const newTitle = prompt("Edit Task", oldTitle);

  if (!newTitle) return;

  await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      title: newTitle
    })
  });

  showTasks();
}
async function deleteUser(id) {
  const confirmDelete = confirm("Are you sure you want to delete this user?");

  if (!confirmDelete) return;

  await fetch(`${API_URL}/user/users/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  showAdmin();
}

async function makeAdmin(id) {
  await fetch(`${API_URL}/user/users/${id}/make-admin`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  showAdmin();
}