const API_URL = "http://localhost:5000/api/auth";

const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const message = document.getElementById("message");
const loading = document.getElementById("loading");
const showPassword = document.getElementById("showPassword");

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function setLoading(button, isLoading) {
  if (isLoading) {
    loading.textContent = "Loading...";
    button.disabled = true;
  } else {
    loading.textContent = "";
    button.disabled = false;
  }
}

if (showPassword) {
  showPassword.addEventListener("change", () => {
    const password = document.getElementById("password");

    password.type = showPassword.checked ? "text" : "password";
  });
}

if (registerBtn) {
  registerBtn.addEventListener("click", async () => {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    if (!name || !email || !password) {
      showMessage("Please fill all fields", "error");
      return;
    }

    try {
      setLoading(registerBtn, true);

      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password, role })
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Registration failed", "error");
        return;
      }

      showMessage("Registration Successful. Redirecting...", "success");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);

    } catch (error) {
      showMessage("API Error. Backend is not running.", "error");
    } finally {
      setLoading(registerBtn, false);
    }
  });
}

if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
      showMessage("Please enter email and password", "error");
      return;
    }

    try {
      setLoading(loginBtn, true);

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Login failed", "error");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("name", data.name);

      showMessage("Login Successful. Redirecting...", "success");

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);

    } catch (error) {
      showMessage("API Error. Backend is not running.", "error");
    } finally {
      setLoading(loginBtn, false);
    }
  });
}