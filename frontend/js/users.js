// USERS.JS

var API_URL = "http://localhost:5000/api/users";

document.addEventListener("DOMContentLoaded", function () {
  loadUsers();
});

/**
 * LOAD USERS
 */
function loadUsers() {
  var grid = document.getElementById("product-grid");

  fetch(API_URL, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + getToken()   // 🔐 IMPORTANT
    }
  })
    .then(function (res) {
      if (!res.ok) throw new Error("Failed to fetch users");
      return res.json();
    })
    .then(function (data) {
      renderUsers(data);
    })
    .catch(function () {
      grid.innerHTML = "<p style='color:red'>Failed to load users</p>";
    });
}

/**
 * RENDER USERS
 */
function renderUsers(users) {
  var grid = document.getElementById("product-grid");

  if (!users || users.length === 0) {
    grid.innerHTML = "<p>No users found</p>";
    return;
  }

  var html = "";

  users.forEach(function (u) {
    html += `
      <div class="card">
        <div class="card-title">${u.fullName || "No Name"}</div>
        <p><strong>Email:</strong> ${u.email}</p>
        <p><strong>Phone:</strong> ${u.phoneNumber || "-"}</p>

        <div style="margin-top:10px;">
          <button class="btn btn-blue" onclick="openEdit('${u._id}', '${u.fullName}', '${u.email}')">Edit</button>
          <button class="btn btn-red" onclick="deleteUser('${u._id}')">Delete</button>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
}

/**
 * DELETE USER
 */
function deleteUser(id) {
  if (!confirm("Delete this user?")) return;

  fetch(API_URL + "/" + id, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + getToken()
    }
  })
    .then(function (res) {
      if (!res.ok) throw new Error();
      loadUsers(); // refresh list
    })
    .catch(function () {
      alert("Failed to delete user");
    });
}

/**
 * OPEN EDIT MODAL
 */
function openEdit(id, name, email) {
  document.getElementById("edit-id").value = id;
  document.getElementById("edit-name").value = name;
  document.getElementById("edit-email").value = email;

  document.getElementById("edit-modal").style.display = "flex";
}

/**
 * CLOSE MODAL
 */
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

/**
 * SUBMIT EDIT
 */
function submitEdit() {
  var id = document.getElementById("edit-id").value;
  var name = document.getElementById("edit-name").value;
  var email = document.getElementById("edit-email").value;

  fetch(API_URL + "/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + getToken()
    },
    body: JSON.stringify({
      fullName: name,
      email: email
    })
  })
    .then(function (res) {
      if (!res.ok) throw new Error();
      closeModal("edit-modal");
      loadUsers();
    })
    .catch(function () {
      alert("Failed to update user");
    });
}