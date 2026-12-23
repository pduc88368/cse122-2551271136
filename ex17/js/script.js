const form = document.querySelector("form"),
  fields = [...form.querySelectorAll("input")],
  result = form.querySelector("output");
function validate(i) {
  const field = fields[i],
    v = field.value;
  const errors = [
    v.trim().length < 2 && "Họ tên cần ít nhất 2 ký tự.",
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && "Email chưa đúng định dạng.",
    v.length < 6 && "Mật khẩu cần ít nhất 6 ký tự.",
    (!v || v !== fields[2].value) && "Mật khẩu xác nhận chưa khớp.",
  ];
  const error = errors[i],
    message = field.nextElementSibling;
  field.className = error ? "loi" : "ok";
  field.setAttribute("aria-invalid", String(!!error));
  message.className = "tb " + field.className;
  message.textContent = error ? "✗ " + error : "✓ Hợp lệ";
  return !error;
}
fields.forEach(
  (f, i) =>
    (f.oninput = () => {
      result.textContent = "";
      validate(i);
      if (i === 2 && fields[3].value) validate(3);
    }),
);
form.onsubmit = (e) => {
  e.preventDefault();
  result.textContent = fields.map((_, i) => validate(i)).every(Boolean)
    ? "Đăng ký thành công!"
    : "";
};
