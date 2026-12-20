let expression = "",
  finished = false;
const screen = document.querySelector("output"),
  line = document.querySelector(".bieu-thuc");
function calculate(s) {
  let pos = 0;
  function factor() {
    if (s[pos] === "−") {
      pos++;
      return -factor();
    }
    if (s[pos] === "+") {
      pos++;
      return factor();
    }
    let value;
    if (s[pos] === "(") {
      pos++;
      value = sum();
      if (s[pos++] !== ")") throw Error();
    } else {
      const number = s.slice(pos).match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/);
      if (!number) throw Error();
      value = Number(number[0]);
      pos += number[0].length;
    }
    if (s[pos] === "%") {
      value /= 100;
      pos++;
    }
    return value;
  }
  function product() {
    let v = factor();
    while (["×", "÷"].includes(s[pos])) {
      const op = s[pos++],
        x = factor();
      v = op === "×" ? v * x : v / x;
    }
    return v;
  }
  function sum() {
    let v = product();
    while (["+", "−"].includes(s[pos])) {
      const op = s[pos++],
        x = product();
      v += op === "+" ? x : -x;
    }
    return v;
  }
  const result = sum();
  if (pos !== s.length || !Number.isFinite(result)) throw Error();
  return Number(result.toPrecision(12));
}
function press(k) {
  if (k === "C") {
    expression = "";
    finished = false;
  } else if (k === "=") {
    line.textContent = expression + " =";
    try {
      expression = String(calculate(expression)).replace(/^-/, "−");
      screen.textContent = expression;
    } catch {
      screen.textContent = "Lỗi";
      expression = "";
    }
    finished = true;
    return;
  } else {
    if (finished && /^[0-9.(]/.test(k)) expression = "";
    finished = false;
    if (k === "( )")
      k =
        /[\d)%]$/.test(expression) &&
        expression.split("(").length > expression.split(")").length
          ? ")"
          : "(";
    if (k === "(" && /[\d)%]$/.test(expression)) expression += "×";
    expression = k === "Backspace" ? expression.slice(0, -1) : expression + k;
  }
  line.textContent = expression;
  screen.textContent = expression || "0";
}
document
  .querySelectorAll("button")
  .forEach((b) => (b.onclick = () => press(b.textContent)));
document.addEventListener("keydown", (e) => {
  const k =
    { Enter: "=", Escape: "C", "*": "×", "/": "÷", "-": "−" }[e.key] || e.key;
  if (/^[0-9.+×÷−()%C=]$/.test(k) || k === "Backspace") {
    e.preventDefault();
    press(k);
  }
});
