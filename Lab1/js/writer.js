// js/writer.js
class Note {
  constructor({ text = "", container, messages, onChange }) {
    this.messages = messages;
    this.onChange = onChange;

    // DOM
    this.wrapper = document.createElement("div");
    this.textarea = document.createElement("textarea");
    this.editSaveBtn = document.createElement("button");
    this.removeBtn = document.createElement("button");

    // Build
    this.textarea.value = text;
    this.textarea.setAttribute("readonly", true);

    this.editSaveBtn.textContent = this.messages.editNote;
    this.editSaveBtn.className = "edit-save";
    this.editSaveBtn.addEventListener("click", () => this.toggleEditSave());

    this.removeBtn.textContent = this.messages.removeNote;
    this.removeBtn.className = "remove";
    this.removeBtn.addEventListener("click", () => this.remove());

    this.wrapper.appendChild(this.textarea);
    this.wrapper.appendChild(this.editSaveBtn);
    this.wrapper.appendChild(this.removeBtn);

    container.appendChild(this.wrapper);
  }

  toggleEditSave() {
    const isReadonly = this.textarea.hasAttribute("readonly");
    if (isReadonly) {
      this.textarea.removeAttribute("readonly");
      this.textarea.focus();
      this.editSaveBtn.textContent = this.messages.saveNote;
    } else { //after Save
      this.textarea.setAttribute("readonly", true);
      this.editSaveBtn.textContent = this.messages.editNote;
      this.onChange?.();
    }
  }

  remove() {
    this.wrapper.remove();
    this.onChange?.();
  }

  getText() {
    return this.textarea.value;
  }
}

class WriterApp {
  constructor(messages) {
    this.messages = messages;

    // Elements
    this.noteContainer = document.getElementById("noteContainer");
    this.addNoteBtn = document.getElementById("addNoteBtn");
    this.saveTimeSpan = document.getElementById("saveTime");
    this.backBtn = document.getElementById("backBtn");

    // Title & heading from messages
    document.title = this.messages.writerPageTitle;
    (document.getElementById("pageHeading") || document.querySelector("h2")).textContent =
      this.messages.writerHeading;

    // Init UI
    this.addNoteBtn.textContent = this.messages.addNote;
    this.backBtn.textContent = this.messages.back;
    this.backBtn.addEventListener("click", () => (location.href = "index.html"));

    // Load & render notes
    this.getNotes().forEach((n) => this.createNote(n.text));

    // Handlers
    this.addNoteBtn.addEventListener("click", () => this.createNote());

    // Show timestamp immediately
    this.updateSaveTime();
  }

  getNotes() {
    return JSON.parse(localStorage.getItem("notes")) || [];
  }

  saveNotes() {
    const notes = Array.from(
      this.noteContainer.querySelectorAll("textarea"),
      (el) => ({ text: el.value })
    );
    localStorage.setItem("notes", JSON.stringify(notes));
    this.updateSaveTime();
  }

  updateSaveTime() {
    const time = new Date().toLocaleTimeString();
    this.saveTimeSpan.textContent = `${this.messages.lastSaved}: ${time}`;
  }

  createNote(text = "") {
    new Note({
      text,
      container: this.noteContainer,
      messages: this.messages,
      onChange: () => this.saveNotes(),
    });
  }
}

// Bootstrap
window.addEventListener("DOMContentLoaded", () => {
  // assumes global `messages` object exists (from user.js)
  new WriterApp(messages);
});
