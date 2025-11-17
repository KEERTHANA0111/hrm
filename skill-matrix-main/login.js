const BASE_URL = "http://localhost:5000/api/auth";

async function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const role_id = document.getElementById("signupRole").value;
 try{
  const res = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role_id }),
  });

  const data = await res.json();
  alert(data.message);
   if (res.ok && data.success) {
      window.location.replace("login.html");
    }
  } catch (err) {
    console.error("Signup error:", err);
    alert("Signup failed. Check console for details.");
  }
}


async function login() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const res = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  if (res.ok && data.success) {
    // Save user data
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('token', data.token);
    window.location.replace("index.html");
  } else {
    alert(data.message);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })();

  if (!user) {
  const path = window.location.pathname;
  if (!path.endsWith("login.html") && !path.endsWith("register.html")) {
    window.location.replace("login.html");
  }
  return;
}

  // ✅ Populate user details on navbar
  const userNameEl = document.getElementById("userName");
  const userRoleEl = document.getElementById("userRole");

  if (userNameEl) userNameEl.textContent = user.name || "User";
  if (userRoleEl) {
    // role might be numeric (role_id), so map it
    const roleMap = { 1: "HR (Admin)", 2: "Manager", 3: "Employee" };
    userRoleEl.textContent = roleMap[user.role_id] || user.role || "Employee";
  }


  // ✅ Moved here — now runs after DOM is ready
  const logoutBtn = document.getElementById('logoutBtn');
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.replace('login.html');
  });
});