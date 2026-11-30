// 1 задание
// Возьмите следующий код и приведите его в соответствие с общепринятым стандартом форматирования,
// соблюдая отступы, выравнивание и правила расстановки пробелов:
/*function multiply(a,b){
  return a*b;
}
const person ={name:'Alice',age:30};
if(person.age>18){console.log('Adult');}
else{console.log('Minor');} */

function multiply(a, b) {
  return a * b;
}

const person = {name: 'Alice', age: 30};

if (person.age > 18) {
  console.log('Adult');
} else {
  console.log('Minor');
}

// 2 задание
// Представьте, что вы работаете в команде, и вам нужно сделать код понятным для всех участников.
// Перепишите следующий код, используя понятные и логичные имена переменных и функций:
/*function x(a, b) {
  let c = a * b;
  return c;
}
let d = x(5, 10);  */

function multiplyValues(a, b) {
  let product = a * b;
  return product;
} 

let result = multiplyValues(5, 10);
console.log(result);

// 3 задание
// Убедитесь, что в коде используется единый стиль оформления. В следующем коде присутствуют смешанные стили кавычек,
// разное использование var, let, и const, а также различное форматирование объектов и массивов. Исправьте код:
/*let items = ["apple", 'banana', "orange"];
let price = {apple: 1, banana: 2, orange:3 };
const total = price['apple'] + price["banana"] + price.orange;

function calculateTotal(items) {
  return items.reduce(function(total, item) {return total + item.price; }, 0); } 
*/
const items = ['apple', 'banana', 'orange'];
const price = { apple: 1, banana: 2, orange: 3 };

function calculateTotal(items) {
  return items.reduce(function(total, item) {
    return total + price[item];
  }, 0);
}

const total = calculateTotal(items);

// 4 задание
// Создайте функцию validateForm, которая принимает объект формы с полями name, email и password.
// Она должна выполнять проверки для каждого поля. Если какое-то поле не заполнено или содержит неверные данные,
// функция должна сразу возвращать ошибку, используя guard expressions. Если все данные верны,
// функция должна возвращать сообщение "Форма успешно отправлена".

function validateForm(form) {
  if (!form) { //проверка, существует ли вообще форма
    return 'Form not found'; 
  }
  if (!form.name || !form.name.trim()) { //проверка, введено ли имя и не поставил ли пользователь случайно пробелы
    return 'Undefined';
  }
  if (!form.email || !form.email.includes('@')) { //введена ли почта и правильно ли её записали в строке
    return 'Invalid email address';
  }
  if (!form.password || form.password.length < 9) { //проверка на наличие пароля и кол-во символов в нём не меньше 9
    return 'At least 9 characters';
  }

  return 'Форма успешно отправлена';
}

const userForm = {
  name: 'Галина',
  email: 'savchen.me@mail.ru',
  password: 'savchenme1234',
};

console.log(validateForm(userForm));