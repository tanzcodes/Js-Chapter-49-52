// Question 1

document.getElementById("signupForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    document.getElementById("result").innerHTML =
    `
    Name: ${name}<br>
    Email: ${email}<br>
    Password: ${password}
    `;
});


// Question 2

function readMore(){

    document.getElementById("dots").style.display =
    "none";

    document.getElementById("more").style.display =
    "inline";
}


// Question 3

let currentRow;

document.getElementById("studentForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("studentName").value;

    let age =
    document.getElementById("studentAge").value;

    let course =
    document.getElementById("studentCourse").value;

    let table =
    document.getElementById("studentTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = age;
    row.insertCell(2).innerHTML = course;

    row.insertCell(3).innerHTML =
    `
    <button onclick="editRow(this)">
    Edit
    </button>

    <button onclick="deleteRow(this)">
    Delete
    </button>
    `;

    this.reset();
});


function deleteRow(btn){
    btn.parentNode.parentNode.remove();
}


function editRow(btn){

    currentRow =
    btn.parentNode.parentNode;

    document.getElementById("editSection")
    .style.display = "block";

    document.getElementById("editName").value =
    currentRow.cells[0].innerHTML;

    document.getElementById("editAge").value =
    currentRow.cells[1].innerHTML;

    document.getElementById("editCourse").value =
    currentRow.cells[2].innerHTML;
}


function updateStudent(){

    currentRow.cells[0].innerHTML =
    document.getElementById("editName").value;

    currentRow.cells[1].innerHTML =
    document.getElementById("editAge").value;

    currentRow.cells[2].innerHTML =
    document.getElementById("editCourse").value;

    document.getElementById("editSection")
    .style.display = "none";
}