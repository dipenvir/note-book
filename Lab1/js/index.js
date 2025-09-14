// js/index.js
class IndexApp {

  constructor() {
    this.init();
  }

  init() {

    document.title = messages.indexTitle; //browser title
    document.getElementById("title").textContent = messages.indexTitle;
    document.getElementById("studentLabel").textContent = messages.studentNameLabel;
    document.getElementById("studentName").textContent = messages.studentNameValue;

    const writerBtn = document.getElementById("writerBtn");
    const readerBtn = document.getElementById("readerBtn");

    writerBtn.textContent = messages.goToWriter;
    readerBtn.textContent = messages.goToReader;

    writerBtn.addEventListener("click", () => (location.href = "writer.html"));
    readerBtn.addEventListener("click", () => (location.href = "reader.html"));
  }
}

// Bootstrapping
window.addEventListener("DOMContentLoaded", () => new IndexApp());
