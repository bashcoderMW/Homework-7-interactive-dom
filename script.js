const greetingButton = document.querySelector("#greeting-button");
const greetingText = document.querySelector("#greeting-text");

greetingButton.addEventListener("click", function() {
    if (greetingText.textContent=== "Hello, World!") {
        greetingText.textContent = "You clicked the button!";
    } else {
        greetingText.textContent = "Hello, World!";
    }                       
});

const colorInput = document.querySelector("#color-input");
colorInput.addEventListener("input", function() {
    colorInput.style.backgroundColor = colorInput.value;
});

const noteInput = document.querySelector("#note-input");
const addNoteButton = document.querySelector("#add-note-button");
const notesList = document.querySelector("#notes-list");

addNoteButton.addEventListener("click", function() {
   if (noteInput.value.trim() === "") {
        return;
    }

    const newNote = document.createElement("li");
    newNote.textContent = noteInput.value;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", function() {
        newNote.remove();
    });

    newNote.appendChild(removeButton);
    notesList.appendChild(newNote);

    noteInput.value = "";
});