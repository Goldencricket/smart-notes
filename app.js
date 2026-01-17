const noteEl = document.getElementById("note");
const statusEl = document.getElementById("status");

const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");

const KEY = "smart-notes:last";

function setStatus(msg) {
  statusEl.textContent = msg;
}

saveBtn.addEventListener("click", () => {
  localStorage.setItem(KEY, noteEl.value);
  setStatus("Saved.");
});

loadBtn.addEventListener("click", () => {
  const saved = localStorage.getItem(KEY);
  noteEl.value = saved ?? "";
  setStatus(saved ? "Loaded saved note." : "Nothing saved yet.");
});

clearBtn.addEventListener("click", () => {
  noteEl.value = "";
  setStatus("Cleared (not saved).");
});
