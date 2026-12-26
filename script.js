function addStudent() {
    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();

    if (!name || !id) {
        alert("Please enter all student information!");
        return;
    }

    const student = document.createElement("div");
    student.className = "student";
    student.textContent = "Name: " + name + " | ID: " + id;

    document.getElementById("studentList").appendChild(student);

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";
}