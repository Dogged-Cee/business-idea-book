loadIdeas();

function saveIdea(){

let idea =
document.getElementById("ideaInput").value;

let category =
document.getElementById("category").value;

if(idea === "") return;

let ideas =
JSON.parse(localStorage.getItem("ideas"))
|| [];

ideas.push({
category: category,
idea: idea
});

localStorage.setItem(
"ideas",
JSON.stringify(ideas)
);

displayIdeas();

document.getElementById(
"ideaInput"
).value = "";

}

function displayIdeas(){

let list =
document.getElementById("ideaList");

list.innerHTML = "";

let ideas =
JSON.parse(localStorage.getItem("ideas"))
|| [];

ideas.forEach((item,index)=>{

list.innerHTML +=
`<li>
<b>Category:</b> ${item.category}
<br>
<b>Idea:</b> ${item.idea}
<br>

<button class="editBtn" onclick="editIdea(${index})">
</button>

<button class="deleteBtn" onclick="deleteIdea(${index})">
</button>

</li>`;

});

}

function deleteIdea(index){

let ideas =
JSON.parse(localStorage.getItem("ideas"));

ideas.splice(index,1);

localStorage.setItem(
"ideas",
JSON.stringify(ideas)
);

displayIdeas();

}

function editIdea(index){

let ideas =
JSON.parse(localStorage.getItem("ideas"));

let newIdea =
prompt(
"Edit Idea:",
ideas[index].idea
);

if(newIdea){

ideas[index].idea = newIdea;

localStorage.setItem(
"ideas",
JSON.stringify(ideas)
);

displayIdeas();

}

}

function loadIdeas(){

displayIdeas();
function toggleDarkMode(){

document.body.classList.toggle(
"dark"
);

}
  }
