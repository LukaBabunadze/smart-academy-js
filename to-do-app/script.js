const input = document.getElementById("todo-input");
const addButton = document.getElementById("add-button");
const list = document.getElementById("todo-list");

addButton.addEventListener("click", () => {
  const text = input.value;

  if (text.length === 0) {
    return;
  }

  const item = document.createElement("li");
  item.textContent = text;

  item.addEventListener("click", () => {
    item.classList.toggle("done");
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "წაშლა";

  deleteButton.addEventListener("click", (event) => {
    event.stopPropagation();
    item.remove();
  });


  item.appendChild(deleteButton);
  list.appendChild(item);
  //   input.setAttribute('value', "");
  input.value = "";
});
