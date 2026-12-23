const tasks = [],
  form = document.querySelector("form"),
  input = form.querySelector("input"),
  list = document.querySelector("ul");
function render() {
  list.replaceChildren();
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.innerHTML =
      '<label><input class="o-kiem" type="checkbox"><span class="ten-viec"></span></label><button class="nut-xoa">Xoá</button>';
    li.querySelector("span").textContent = task.name;
    const check = li.querySelector("input");
    check.checked = task.done;
    li.classList.toggle("done", task.done);
    check.onchange = () => {
      task.done = check.checked;
      li.classList.toggle("done", task.done);
      count();
    };
    li.onclick = (e) => {
      if (e.target === li) check.click();
    };
    li.querySelector("button").onclick = () => {
      tasks.splice(i, 1);
      render();
    };
    list.append(li);
  });
  count();
}
function count() {
  document.querySelector("footer").textContent =
    "Còn " + tasks.filter((t) => !t.done).length + " việc chưa hoàn thành";
}
form.onsubmit = (e) => {
  e.preventDefault();
  if (!input.value.trim()) return;
  tasks.push({ name: input.value.trim(), done: false });
  input.value = "";
  input.focus();
  render();
};
render();
