function addItem() {
    var input = document.getElementById("myInput");
    var text = input.value;

    if (text === "") {
        alert("Please write something!");
        return;
    }

    var list = document.getElementById("myList");
    var li = document.createElement("li");


    li.innerHTML = '<input type="checkbox" onclick="checkItem(this)"> ' +
        '<span>' + text + '</span> ' +
        '<button onclick="deleteItem(this)">Delete</button>';

    list.appendChild(li);
    input.value = "";
}

function checkItem(checkbox) {

    var li = checkbox.parentElement;
    li.classList.toggle("done");
}

function deleteItem(btn) {
    btn.parentElement.remove();
}
