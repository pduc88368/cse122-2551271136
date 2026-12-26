const toggle = document.querySelector(".cong-gat");
function theme(dark) {
  document.body.classList.toggle("toi", dark);
  toggle.setAttribute("aria-checked", String(dark));
  document.querySelector("#status").textContent =
    "Chế độ hiện tại: " + (dark ? "Tối" : "Sáng");
}
toggle.onclick = () => theme(!document.body.classList.contains("toi"));
theme(false);
