const buttons = document.querySelectorAll("button");
function select(index) {
  document.querySelector("img").className = "fx" + index;
  buttons.forEach((b, i) => {
    b.classList.toggle("active", i === index);
    b.setAttribute("aria-pressed", String(i === index));
  });
}
buttons.forEach((b, i) => (b.onclick = () => select(i)));
select(0);
