let note = document.getElementById("note");
let noteBg = document.getElementById("noteBg");
let noteBtn = document.getElementById("noteBtn");
let loggedInUser = localStorage.getItem("StickifyLoggedUser");
let notesArr = [];
let home_notes = document.getElementById("home_notes");
let navUser = document.getElementById("navUser");
let noteId = crypto.randomUUID();

function createNote() {
  let user = JSON.parse(loggedInUser);
  let noteObj = {
    noteId: crypto.randomUUID(),
    userId: user.user_id,
    note: note.value,
    date_created: new Date().toLocaleString(),
    bg_color: noteBg.value
  }

  let previousNotes = localStorage.getItem("StickifyNotes");
  if (previousNotes != null) {
    notesArr = JSON.parse(previousNotes);
  }
  notesArr.push(noteObj);
  localStorage.setItem("StickifyNotes", JSON.stringify(notesArr));
  alert("Note Added Successfully");
}

function viewNotes() {
  let user = JSON.parse(loggedInUser);
  let allNotes = localStorage.getItem("StickifyNotes");
  if (allNotes == null) {
    return;
  }
  let user_notes = [];
  let notes = JSON.parse(allNotes);
  for (let i = 0; i < notes.length; i++) {
    if (notes[i].userId == user.user_id) {
      user_notes.push(notes[i]);
    }
  }

  let home_content = "";
  for (let i = 0; i < user_notes.length; i++) {
    home_content += `<div class="note_content">
                    <div class="note_top">
                        <p>${user_notes[i].date_created}</p>
                        <button onclick = "deleteNote('${user_notes[i].noteId}')">🗑</button>
                    </div>
                    <p class="note_body"
                    style="background-color: ${user_notes[i].bg_color}; ${user_notes[i].bg_color ? "color:white" : ""}">${user_notes[i].note}</p>
                </div>`;
  }
  home_notes.innerHTML = home_content
}

function viewLoggedUser() {
  let user = JSON.parse(loggedInUser);
  let welcomeMsg = document.createElement("p");
  let userName = document.createElement("h4");

  welcomeMsg.innerHTML = "Welcome";
  userName.innerHTML = `${user.first_name} ${user.last_name}`;
  navUser.appendChild(welcomeMsg);
  navUser.appendChild(userName);
}

function deleteNote(noteId) {
  let note_details = {
    noteId: noteId
  };
  let allNotes = localStorage.getItem("StickifyNotes");
  if (allNotes != null) {
    let notesArr = JSON.parse(allNotes);
    let newArr = [];

    for (let i = 0; i < notesArr.length; i++) {
      if ((notesArr[i].noteId !== note_details.noteId)) {
        newArr.push(notesArr[i]);

        localStorage.setItem("StickifyNotes", JSON.stringify(newArr));
        viewNotes();
      }
    }
  }
}


if (loggedInUser != null) {
  noteBtn.addEventListener("click", function () {
    createNote();
    viewNotes();
  });
  viewNotes();
  viewLoggedUser();
}

