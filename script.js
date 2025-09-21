// 1)Вивести result в консоль. Перевірити тип змінної result= 5+5+’5’.
const result = 5+5+'5'; // 5 + 5 = 105
console.log(result);
console.log(typeof result);
// Створіть змінну email з вашою електронною адресою. Напишіть скрипт, який перевіря чи містить змінна email символ @ i рахує загальну кількість символів. Результат виведіть в консоль.
const email = " test@gmail.com ";
const findSymbol = email.includes("@");
console.log(findSymbol);
console.log(email.length);

// Записати в окремих змінних кожне слово: Mу, name, is. Поєднати всі слова в змінну fullName. До змінної fullName додати "Viktor", fullName вивести в консоль.
const str1 = "My";
const str2 = "name";
const str3 = "is";
const fullName = str1 +" "+ str2 +" "+ str3 +" "+ "Viktor";
console.log(fullName);

// Створіть змінну userName з ім''ям користувача і змінну рayment з сумою до оплати. За допомогою шаблонного рядка виведіть на екран через alert повідомлення на прикладі цього: «Дякуємо, Олександро! До сплати 300 гривень»
const userName = "Olena";
const payment = 500;
alert(`Дякуємо, ${userName}! До сплати ${payment} гривень`);
