const add = document.querySelector(".createNote")
const noteTitle = document.querySelector(".createNewNote input")
const noteContent = document.querySelector(".createNewNote textarea")
const notes = document.querySelector(".notes")
const add1 = document.querySelector(".createNote1")
const noteTitle1 = document.querySelector(".createNewNote1 input")
const noteContent1 = document.querySelector(".createNewNote1 textarea")
const showCreate = document.querySelector(".showCreateNewNote");
const create = document.querySelector(".createNewNotePage");
const noNote = document.querySelector(".notes span")

function clearNotes(){
    notes.querySelectorAll(".note").forEach(n => n.remove());
}


function createNote(noteTitle, noteContent){
    const note = document.createElement("div");
    note.classList.add("note");

    const options = document.createElement("div");
    options.classList.add("options");
    const edit = document.createElement("button");
    edit.classList.add("edit")
    const editImg = document.createElement("img");
    editImg.src = "edit.png";
    editImg.alt = "Edit";
    editImg.classList.add("editImg")
    edit.appendChild(editImg);
    const del = document.createElement("button");
    del.classList.add("del")
    const delImg = document.createElement("img");
    delImg.src = "delete.png";
    delImg.alt = "Delete";
    delImg.classList.add("delImg")
    del.appendChild(delImg);
    options.appendChild(edit);
    options.appendChild(del);
    
    
    const noteCont = document.createElement("div");
    noteCont.classList.add("noteCont");
    const title = document.createElement("h3");
    title.classList.add("title");
    const content = document.createElement("div");
    content.classList.add("content");
    title.textContent = noteTitle;
    content.textContent = noteContent;
    noteCont.appendChild(title);
    noteCont.appendChild(content);
    note.appendChild(noteCont);
    note.appendChild(options);
    document.querySelector(".notes").prepend(note);
}


function createNotes(){
    let noteObj = JSON.parse(localStorage.getItem("NOTES"));

    if(Object.keys(noteObj).length == 0){
        noNote.style.display = "initial";
    }
    else{
        noNote.style.display = "none";
        for(let i in noteObj){
            createNote(i, noteObj[i]);
        }
    }
}

let allNotes = {};
let initialNotes = localStorage.getItem("NOTES");
if(initialNotes){
    allNotes = JSON.parse(initialNotes);
    createNotes();
}
else{
    noNote.style.display = "initial";
}


add.addEventListener("click", ()=>{
    let title = noteTitle.value.trim();
    let cont = noteContent.value.trim();
    if(title === ""){
        alert("No Title Added!")
    }
    else if(cont === ""){
        alert("Nothing to Save!")
    }
    else{
        allNotes[title] = cont;
        localStorage.setItem("NOTES", JSON.stringify(allNotes));
        clearNotes();
        createNotes();
        noteTitle.value = "";
        noteContent.value = "";
    }
})
add1.addEventListener("click", ()=>{
    let title = noteTitle1.value.trim();
    let cont = noteContent1.value.trim();
    if(title === ""){
        alert("No Title Added!")
    }
    else if(cont === ""){
        alert("Nothing to Save!")
    }
    else{
        allNotes[title] = cont;
        localStorage.setItem("NOTES", JSON.stringify(allNotes));
        clearNotes();
        createNotes();
        noteTitle1.value = "";
        noteContent1.value = "";
        create.style.display = "none";
        showCreate.style.display = "initial";
        document.body.style.overflow = "auto";
    }

})


notes.addEventListener("click", (event)=>{
    if(event.target.className === "editImg"){
        if(window.getComputedStyle(document.querySelector(".createNewNote")).display == "none"){
            let toEdit = event.target.parentElement.parentElement.parentElement.children[0];
            noteTitle1.value = toEdit.children[0].textContent;
            noteContent1.value = toEdit.children[1].textContent;
            create.style.display = "flex";
            create.style.alignItems = "center";
            showCreate.style.display = "none";
            document.querySelector("body").style.overflow = "hidden";
            delete allNotes[toEdit.children[0].textContent];
            localStorage.setItem("NOTES", JSON.stringify(allNotes));
            clearNotes();
            createNotes();
        }
        else{
            let toEdit = event.target.parentElement.parentElement.parentElement.children[0];
            noteTitle.value = toEdit.children[0].textContent;
            noteContent.value = toEdit.children[1].textContent;
            delete allNotes[toEdit.children[0].textContent];
            localStorage.setItem("NOTES", JSON.stringify(allNotes));
            clearNotes();
            createNotes();
        }
    }
})

notes.addEventListener("click", (event)=>{
    if(event.target.className === "delImg"){
        let toDel = event.target.parentElement.parentElement.parentElement.children[0].children[0].textContent;
        delete allNotes[toDel];
        localStorage.setItem("NOTES", JSON.stringify(allNotes));
        clearNotes();
        createNotes();
    }
})


showCreate.addEventListener("click", ()=>{
    create.style.display = "flex";
    create.style.alignItems = "center";
    showCreate.style.display = "none";
    document.querySelector("body").style.overflow = "hidden";
})

document.querySelector(".close img").addEventListener("click", ()=>{
    noteTitle1.value = "";
    noteContent1.value = "";
    create.style.display = "none";
    showCreate.style.display = "initial";
    document.body.style.overflow = "auto";
})
