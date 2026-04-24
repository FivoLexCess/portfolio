// TYPING ANIMATION
const words = [
"Graphic Designer",
"Video Editor",
"Web Developer",
"App Creator"
];

let i = 0;
let j = 0;
let current = "";
let deleting = false;

function type() {

current = words[i];

if (!deleting) j++;
else j--;

document.getElementById("typing").textContent =
current.substring(0, j);

if (!deleting && j === current.length) {
deleting = true;
setTimeout(type, 1000);
return;
}

if (deleting && j === 0) {
deleting = false;
i = (i + 1) % words.length;
}

setTimeout(type, deleting ? 60 : 100);
}

type();

// CV TOGGLE
function toggleCV() {
const box = document.getElementById("cvBox");
box.style.display =
box.style.display === "block" ? "none" : "block";
}

// BACKGROUND PARTICLES (soft glow)
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let dots = [];

for (let i = 0; i < 50; i++) {
dots.push({
x: Math.random() * canvas.width,
y: Math.random() * canvas.height,
r: Math.random() * 3
});
}

function draw() {
ctx.clearRect(0, 0, canvas.width, canvas.height);

dots.forEach(d => {

ctx.beginPath();
ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);

ctx.fillStyle = "rgba(179,136,255,0.6)";
ctx.shadowBlur = 15;
ctx.shadowColor = "#b388ff";

ctx.fill();

d.y -= 0.3;

if (d.y < 0) d.y = canvas.height;

});

requestAnimationFrame(draw);
}

draw();
// CHAT SYSTEM (LOCAL STORAGE)

function loadMsgs() {
let box = document.getElementById("chatBox");
box.innerHTML = "";

let msgs = JSON.parse(localStorage.getItem("msgs")) || [];

msgs.forEach(m => {
let div = document.createElement("div");
div.classList.add("msg");
div.textContent = m;
box.appendChild(div);
});
}

function sendMsg() {
let input = document.getElementById("msgInput");
let msg = input.value;

if(msg.trim() === "") return;

let msgs = JSON.parse(localStorage.getItem("msgs")) || [];

msgs.push(msg);

localStorage.setItem("msgs", JSON.stringify(msgs));

input.value = "";

loadMsgs();
}

loadMsgs();
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_SENDER",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// SEND MESSAGE
window.sendMsg = async function () {
  let input = document.getElementById("msgInput");

  if (!input.value.trim()) return;

  await addDoc(collection(db, "messages"), {
    text: input.value,
    time: serverTimestamp()
  });

  input.value = "";
};

// LIVE LOAD
const q = query(collection(db, "messages"), orderBy("time"));

onSnapshot(q, (snapshot) => {

  let box = document.getElementById("chatBox");
  box.innerHTML = "";

  snapshot.forEach(doc => {

    let div = document.createElement("div");
    div.classList.add("msg");
    div.textContent = doc.data().text;

    box.appendChild(div);

  });

});