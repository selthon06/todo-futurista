function addTask() {
    let input = document.getElementById("tarefa");
    let texto = input.value;

    if (texto === "") return;

    let li = document.createElement("li");
    li.innerHTML = texto;

    li.onclick = () => {
        li.style.textDecoration = "line-through";
    };

    let btn = document.createElement("button");
    btn.innerHTML = "X";
    btn.onclick = () => li.remove();

    li.appendChild(btn);

    document.getElementById("lista").appendChild(li);

    input.value = "";
}