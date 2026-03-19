// ─── Configuration ───────────────────────────────────────────────────────────
const SHEETDB_URL = 'https://sheetdb.io/api/v1/lt7jod8971khb';
const DEADLINE = new Date('2026-04-02T12:00:00').getTime();

// ─── Deadline Check ───────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    checkDeadline();
});

function checkDeadline() {
    const now = new Date().getTime();
    if (now > DEADLINE) {
        const formContent = document.getElementById('registrationContent');
        const closedBanner = document.getElementById('registrationClosedBanner');
        if (formContent) formContent.style.display = 'none';
        if (closedBanner) closedBanner.style.display = 'block';
    }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function setLoading(isLoading) {
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    submitBtn.disabled = isLoading;
    btnText.style.display = isLoading ? 'none' : 'inline';
    btnLoader.style.display = isLoading ? 'inline-block' : 'none';
}

function showSuccess() {
    const modal = document.getElementById('successModal');
    if (modal) modal.style.display = 'flex';
}

function showError(message) {
    // Use a styled toast instead of plain alert when possible
    const msg = message || 'Registration failed. Please try again.';
    // Fallback to alert
    alert('❌ ' + msg);
}

// ─── Duplicate Email Check ────────────────────────────────────────────────────
async function isEmailAlreadyRegistered(email) {
    try {
        const res = await fetch(`${SHEETDB_URL}/search?Email=${encodeURIComponent(email)}`);
        const data = await res.json();
        return Array.isArray(data) && data.length > 0;
    } catch {
        // If check fails, allow submission to proceed
        return false;
    }
}

// ─── Form Submission ──────────────────────────────────────────────────────────
document.getElementById('registrationForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData.entries());

    // Eligibility checkbox validation
    const eligibilityCheckbox = document.getElementById('eligibilityConfirm');
    if (!eligibilityCheckbox.checked) {
        alert('⚠️ You must confirm that all team members are Engineering Students.');
        return;
    }

    // Basic email format check
    const emailVal = data['Email'] || '';
    if (!emailVal.includes('@')) {
        showError('Please enter a valid email address.');
        return;
    }

    setLoading(true);

    try {
        // Check for duplicate email
        const duplicate = await isEmailAlreadyRegistered(emailVal);
        if (duplicate) {
            showError('This email is already registered! Each team leader can register only once.');
            setLoading(false);
            return;
        }

        // Prepare SheetDB payload  ─ column names must match your Google Sheet headers exactly
        const registrationData = {
            data: [
                {
                    "Timestamp": new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
                    "Team Name": data['Team Name'] || '',
                    "Leader Name": data['Leader Name'] || '',
                    "Email": data['Email'] || '',
                    "Phone": data['Phone'] || '',
                    "LinkedIn": data['LinkedIn'] || '',
                    "GitHub": data['GitHub'] || '',
                    "Member2": data['Member2'] || '',
                    "Member3": data['Member3'] || 'N/A',
                    "Member4": data['Member4'] || 'N/A'
                }
            ]
        };

        // POST to SheetDB
        const response = await fetch(SHEETDB_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(registrationData)
        });

        if (!response.ok) {
            throw new Error(`Server responded with status ${response.status}`);
        }

        const result = await response.json();
        console.log('SheetDB Response:', result);

        // SheetDB returns { "created": 1 } on success
        if (result.created >= 1) {
            this.reset();
            showSuccess();
        } else {
            throw new Error('Unexpected response from server.');
        }

    } catch (error) {
        console.error('Registration error:', error);
        showError('Registration failed. Please check your connection and try again.');
    } finally {
        setLoading(false);
    }
});
