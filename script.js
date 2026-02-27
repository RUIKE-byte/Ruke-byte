let records = JSON.parse(localStorage.getItem('moduleRecords')) || [];
let mode = 'login';

function switchAuth(type) {
    mode = type;

    document.getElementById('auth-title').innerText =
        type === 'login' ? 'Log in' : 'Sign up';

    document.getElementById('auth-submit').innerText =
        type === 'login' ? 'Log in' : 'Create Account';

    document.getElementById('confirm-pass-group')
        .classList.toggle('hidden', type === 'login');

    document.getElementById('tab-login')
        .classList.toggle('active', type === 'login');

    document.getElementById('tab-sign')
        .classList.toggle('active', type === 'sign');
}

function handleAuth() {
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value;
    
    if (user.length < 6 || user.length > 15) {
    alert("Username must be 6 to 15 characters only.");
    return;
}

if (pass.length < 6 || pass.length > 15)
 {
    alert("Password must be 6 to 15 characters only.");
    return;
}

    if (!user || !pass) return alert("Fill all fields");

    if (mode === 'sign') {
        const confirmPass = document.getElementById('confirm-password').value;

        if (pass !== confirmPass)
            return alert("Passwords do not match");

        if (localStorage.getItem('user_' + user))
            return alert("Username already exists");

        localStorage.setItem('user_' + user, pass);
        alert("Account created! Please log in.");
        switchAuth('login');
    } else {
        const savedPass = localStorage.getItem('user_' + user);

        if (savedPass === pass) {
            localStorage.setItem('session', user);
            showDashboard(user);
        } else {
            alert("Invalid login");
        }
    }
}

function showDashboard(user) {
    document.getElementById('login-view').classList.add('hidden');
    document.getElementById('dashboard-view').classList.remove('hidden');
    document.getElementById('user-display').innerText =
        "Logged in as: " + user;
    updateTable();
}

function logout() {
    localStorage.removeItem('session');
    location.reload();
}

const form = document.getElementById('trackerForm');
const tableBody = document.getElementById('reportTableBody');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const newRecord = {
        student: document.getElementById('studentName').value,
        module: document.getElementById('moduleTitle').value,
        acknowledged: document.getElementById('parentAck').checked
    };

    records.push(newRecord);
    localStorage.setItem('moduleRecords', JSON.stringify(records));

    form.reset();
    updateTable();
});

function updateTable() {
    tableBody.innerHTML = '';

    if (records.length === 0) {
        tableBody.innerHTML =
            '<tr><td colspan="4" style="text-align:center;color:#999;">No records found</td></tr>';
        return;
    }

    records.forEach((record, index) => {
        const row = document.createElement('tr');

        const status = record.acknowledged
            ? '<span class="status-signed">Signed</span>'
            : '<span class="status-pending">Pending</span>';

        row.innerHTML = `
            <td>${record.student}</td>
            <td>${record.module}</td>
            <td>${status}</td>
            <td><button class="delete-btn" onclick="deleteRecord(${index})">Delete</button></td>
        `;

        tableBody.appendChild(row);
    });
}

function deleteRecord(index) {
    if (confirm("Delete this record?")) {
        records.splice(index, 1);
        localStorage.setItem('moduleRecords', JSON.stringify(records));
        updateTable();
    }
}

window.onload = () => {
    const session = localStorage.getItem('session');
    if (session) showDashboard(session);
};