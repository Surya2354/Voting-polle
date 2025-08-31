let votes = JSON.parse(localStorage.getItem("votes")) || [];
let voters = JSON.parse(localStorage.getItem("voters")) || [];

function castVote() {
  const name = document.getElementById("voterName").value.trim();
  const mobile = document.getElementById("voterMobile").value.trim();
  const candidate = document.getElementById("candidateSelect").value;

  if (!name || !mobile) {
    alert("कृपया नाम और मोबाइल नंबर भरें");
    return;
  }

  if (voters.find(v => v.mobile === mobile)) {
    alert("इस मोबाइल नंबर से पहले ही वोट डाला जा चुका है");
    return;
  }

  voters.push({ name, mobile });
  votes.push({ name, mobile, candidate, time: new Date().toLocaleString() });

  localStorage.setItem("votes", JSON.stringify(votes));
  localStorage.setItem("voters", JSON.stringify(voters));

  updateVoterList();
  alert("वोट सफलतापूर्वक दर्ज किया गया!");
}

function updateVoterList() {
  const voterList = document.getElementById("voterList");
  voterList.innerHTML = "";
  voters.forEach(v => {
    let li = document.createElement("li");
    li.textContent = v.name + " (" + v.mobile + ")";
    voterList.appendChild(li);
  });
}

function adminLogin() {
  const pass = document.getElementById("adminPass").value;
  if (pass === "130520") {
    document.getElementById("adminPanel").style.display = "block";
    updateDetailedVotes();
  } else {
    alert("गलत पासवर्ड!");
  }
}

function updateDetailedVotes() {
  const detailedList = document.getElementById("detailedVotes");
  detailedList.innerHTML = "";
  votes.forEach(v => {
    let li = document.createElement("li");
    li.textContent = v.name + " (" + v.mobile + ") → " + v.candidate + " at " + v.time;
    detailedList.appendChild(li);
  });
}

function resetPoll() {
  if (confirm("क्या आप सभी वोट मिटाना चाहते हैं?")) {
    localStorage.removeItem("votes");
    localStorage.removeItem("voters");
    votes = [];
    voters = [];
    updateVoterList();
    updateDetailedVotes();
    alert("सभी वोट मिटा दिए गए हैं।");
  }
}

updateVoterList();
