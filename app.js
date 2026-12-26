// ===== RESULT LOGIC - Muhammad Hasnain =====
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");

checkBtn.addEventListener("click", () => {
  let name = document.getElementById("fullName").value || "Muhammad Hasnain";
  let m1 = Number(document.getElementById("sub1").value) || 0;
  let m2 = Number(document.getElementById("sub2").value) || 0;
  let m3 = Number(document.getElementById("sub3").value) || 0;
  let m4 = Number(document.getElementById("sub4").value) || 0;
  let m5 = Number(document.getElementById("sub5").value) || 0;
  let m6 = Number(document.getElementById("sub6").value) || 0;

  let obtained = m1 + m2 + m3 + m4 + m5 + m6;
  let percent = (obtained / 600 * 100).toFixed(2);

  let grade, remark;
  if (percent >= 90) { grade = "A+"; remark = "Excellent Hasnain! 🔥"; }
  else if (percent >= 80) { grade = "A"; remark = "Very Good! 👍"; }
  else if (percent >= 70) { grade = "B"; remark = "Good, aur mehnat karo"; }
  else if (percent >= 60) { grade = "C"; remark = "Theek hai, improve karo"; }
  else if (percent >= 50) { grade = "D"; remark = "Pass ho, mehnat zaroori hai"; }
  else if (percent >= 33) { grade = "E"; remark = "Barely Pass"; }
  else { grade = "F"; remark = "Fail, haar mat mano"; }

  document.getElementById("oName").innerText = name;
  document.getElementById("oTotal").innerText = obtained + " / 600";
  document.getElementById("oPer").innerText = percent + "%";
  document.getElementById("oGrade").innerText = grade;
  document.getElementById("oRemark").innerText = remark;
});

resetBtn.addEventListener("click", () => {
  document.querySelectorAll("input").forEach(el => {
    if(el.id !== "fullName") el.value = "";
  });
  document.getElementById("oName").innerText = "-";
  document.getElementById("oTotal").innerText = "0 / 600";
  document.getElementById("oPer").innerText = "0%";
  document.getElementById("oGrade").innerText = "-";
  document.getElementById("oRemark").innerText = "-";
});

// ===== CHATBOT LOGIC - Hasnain Assistant =====
const chatArea = document.getElementById("chatArea");
const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");

function showBubble(text, side) {
  let d = document.createElement("div");
  d.className = "bubble " + side;
  d.innerText = text;
  chatArea.appendChild(d);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function getAnswer(q) {
  q = q.toLowerCase();
  let totalText = document.getElementById("oTotal").innerText;
  let perText = document.getElementById("oPer").innerText;
  let gradeText = document.getElementById("oGrade").innerText;

  if (q.includes("salam") || q.includes("hi") || q.includes("hello")) {
    return "Walaikum Salam Hasnain! Kya haal hai? Result check kar liya tumne?";
  }
  if (q.includes("grade")) {
    if (gradeText === "-") return "Pehle upar marks daal ke 'Show My Result' dabao, phir main grade bataunga.";
    return `Hasnain, tumhara Grade ${gradeText} hai. Percentage ${perText} hai.`;
  }
  if (q.includes("pass")) {
    if (gradeText === "-") return "Pehle result nikalo, phir main bataunga pass ho ya fail.";
    if (gradeText === "F") return "Afsoos, is dafa fail hai. Lekin Hasnain haar nahi manta, agli dafa top karoge!";
    return `Mubarak ho Hasnain! Tum Pass ho. Tumhare ${totalText} marks aaye hain.`;
  }
  if (q.includes("topper") || q.includes("acha") || q.includes("parhai")) {
    return "Topper banne ka raaz: Roz 2 ghanta parhai, mobile kam, aur past papers zyada. Tum kar sakte ho Hasnain!";
  }
  if (q.includes("tum") && q.includes("naam")) {
    return "Mera naam Hasnain Assistant hai, main Muhammad Hasnain ka personal assistant hoon.";
  }
  if (q.includes("shukria") || q.includes("thanks")) {
    return "Welcome Hasnain! Duaon me yaad rakhna.";
  }
  return "Ye baat samajh nahi aayi. Try karo: 'Mera grade kya hai?' ya 'Topper kaise bano?'";
}

function sendMessage() {
  let val = msgInput.value.trim();
  if (!val) return;
  showBubble(val, "right");
  msgInput.value = "";
  setTimeout(() => showBubble(getAnswer(val), "left"), 600);
}

sendBtn.addEventListener("click", sendMessage);
msgInput.addEventListener("keydown", (e) => { if (e.key === "Enter") sendMessage(); });

document.querySelectorAll(".sug").forEach(btn => {
  btn.addEventListener("click", () => {
    msgInput.value = btn.innerText;
    sendMessage();
  });
});