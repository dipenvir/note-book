class ReaderApp {
  constructor(messages, { refreshMs = 2000 } = {}) {
    this.messages = messages;
    this.refreshMs = refreshMs;

    // Elements
    this.readerNotes = document.getElementById("readerNotes");
    this.retrieveTimeSpan = document.getElementById("retrieveTime");
    this.backBtn = document.getElementById("backBtn");

    // Title & heading from messages
    document.title = this.messages.readerPageTitle;
    (document.getElementById("pageHeading") || document.querySelector("h2")).textContent =
      this.messages.readerHeading;

    // Init UI
    this.backBtn.textContent = this.messages.back;
    this.backBtn.addEventListener("click", () => (location.href = "index.html"));

    // First load + periodic refresh
    this.loadNotes();
    this._timer = setInterval(() => this.loadNotes(), this.refreshMs);
  }

  _getSavedNotes() {
    return JSON.parse(localStorage.getItem("notes")) || [];
  }

  loadNotes() {
    const notes = this._getSavedNotes();

    // Clear and render
    this.readerNotes.innerHTML = "";
    notes.forEach((note) => {
      const noteDiv = document.createElement("div");
      noteDiv.className = "note";
      noteDiv.textContent = note.text;
      this.readerNotes.appendChild(noteDiv);
    });

    // Update retrieved timestamp
    const time = new Date().toLocaleTimeString();
    this.retrieveTimeSpan.textContent = `${this.messages.lastRetrieved}: ${time}`;
  }
}

// Bootstrap
window.addEventListener("DOMContentLoaded", () => {
  // assumes global `messages` object exists (from user.js)
  new ReaderApp(messages, { refreshMs: 2000 });
});
