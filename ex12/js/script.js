const form = document.querySelector('#form-lich');
const yearInput = form.elements.year;
const monthInput = form.elements.month;
const dayInput = form.elements.day;
const errorMessage = document.querySelector('#loi-nhap');
const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function createLocalDate(year, month, day) {
  const date = new Date(year, month - 1, day);

  if (year < 100) {
    const correctedDate = new Date(year, month - 1, 1);
    correctedDate.setFullYear(year);
    correctedDate.setDate(day);
    return correctedDate;
  }

  return date;
}

function renderCalendar(date) {
  document.querySelector('#nam').textContent = date.getFullYear();
  document.querySelector('#thang').textContent = `Tháng ${date.getMonth() + 1}`;
  document.querySelector('#ngay').textContent = date.getDate();
  document.querySelector('#thu').textContent = weekdayFormatter.format(date);

  const hour = new Date().getHours();
  const greeting = hour < 12
    ? 'Chào buổi sáng!'
    : hour < 18
      ? 'Chào buổi chiều!'
      : 'Chào buổi tối!';
  document.querySelector('#loi-chao').textContent = greeting;
}

function showDateError() {
  errorMessage.textContent = 'Ngày này không tồn tại trong tháng đã chọn.';
  errorMessage.hidden = false;
  dayInput.setAttribute('aria-invalid', 'true');
  dayInput.focus();
}

function clearDateError() {
  errorMessage.hidden = true;
  errorMessage.textContent = '';
  dayInput.removeAttribute('aria-invalid');
}

function setInputsToToday() {
  const today = new Date();
  dayInput.value = today.getDate();
  monthInput.value = today.getMonth() + 1;
  yearInput.value = today.getFullYear();
  renderCalendar(today);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const year = Number(yearInput.value);
  const month = Number(monthInput.value);
  const day = Number(dayInput.value);
  const selectedDate = createLocalDate(year, month, day);

  if (
    selectedDate.getFullYear() !== year
    || selectedDate.getMonth() !== month - 1
    || selectedDate.getDate() !== day
  ) {
    showDateError();
    return;
  }

  clearDateError();
  renderCalendar(selectedDate);
});

form.addEventListener('input', clearDateError);
setInputsToToday();
