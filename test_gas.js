
const fetch = require('node-fetch');

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwIvvOhI7OtauTgazd-ZSUk95JD1SrgMMjkkZgzWEBIRK-HUolDt4PFHD_pa66ureoq5Q/exec';

const testData = {
    timestamp: new Date().toISOString(),
    teamName: "Test Team",
    leaderName: "Test Leader",
    leaderEmail: "test@example.com",
    leaderPhone: "1234567890",
    leaderLinkedIn: "https://linkedin.com",
    leaderGitHub: "https://github.com",
    member2Name: "Member 2",
    totalMembers: 2,
    teamMembers: "Test Leader, Member 2"
};

console.log("Testing URL:", SCRIPT_URL);

fetch(SCRIPT_URL, {
    method: 'POST',
    redirect: 'follow',
    body: JSON.stringify(testData),
    headers: {
        "Content-Type": "text/plain"
    }
})
    .then(res => {
        console.log("Status:", res.status);
        return res.text();
    })
    .then(text => {
        console.log("Response text:", text);
        try {
            const json = JSON.parse(text);
            console.log("Parsed JSON:", json);
        } catch (e) {
            console.log("Response is not JSON");
        }
    })
    .catch(err => console.error("Error:", err));
