const input = document.querySelector('#itemInput');
const form = document.querySelector('form');
const list = document.querySelector('ul');
form.addEventListener('submit', addItem);
function addItem(e) {
  e.preventDefault();

  
  let text = document.createElement('p');
  let value = input.value.trim();
  if (value === "") { return };
  text.textContent = value;

    let li = document.createElement('li');
  list.appendChild(li)

  let check = document.createElement("input");
  check.type = "checkbox"
  check.className = "checked";
  li.className = 'additem';
  check.addEventListener('change', checkbox);
  function checkbox() {
    if (check.checked) {
      text.style.textDecoration = "line-through"
      text.style.opacity = "0.5"
    } else {
      text.style.textDecoration = "none"
      text.style.opacity = "1"

    }
  }
  let button = document.createElement('button');
  button.textContent = " remove";
  button.className = "delete";
  button.addEventListener("click", off)
  function off() {
    li.remove()
  }
  li.append(check, text, button);
  input.value = '';
}








































