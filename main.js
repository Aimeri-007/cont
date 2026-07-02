console.log("========== 1.1 ==========");
const multiplyArrow = (a, b) => a * b;

const isEven = (number) => number % 2 === 0;

console.log( multiplyArrow(3, 4)); 
console.log( multiplyArrow(5, 5)); 

console.log( isEven(10)); 
console.log( isEven(7));   



console.log("========== 1.2 ==========");

//1
function countVowels(str) {
  const vowels = "aeiouyауоыиэяюёе"; 
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i].toLowerCase();
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log( countVowels("hello"));       
console.log( countVowels("Бишкек"));     
console.log( countVowels("JavaScript"));

// 2
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log( reverseString("hello"));
console.log( reverseString("Бишкек"));

// 3
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log( factorial(5)); 
console.log( factorial(0));

// 4
function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log( sumTo(5)); 
console.log( sumTo(10)); 

// 5
function createProduct(name, price) {
  return { 
    name, 
    price, 
    currency: "сом" };
}
console.log(createProduct("Ручка", 25));



console.log("========== 2 ==========");

const products = [
  { name: "Ноутбук",    price: 45000, inStock: true  },
  { name: "Мышь",       price: 800,   inStock: false },
  { name: "Клавиатура", price: 2500,  inStock: true  },
  { name: "Монитор",    price: 15000, inStock: true  },
  { name: "Наушники",   price: 3200,  inStock: false }
];

// 1.
const productNames = products.map(p => p.name);
console.log("1) Названия товаров:", productNames);

// 2.
const inStockProducts = products.filter(p => p.inStock);
console.log("2) В наличии:", inStockProducts);

// 3. 
const firstExpensive = products.find(p => p.price > 10000);
console.log("3) Первый товар дороже 10000:", firstExpensive);

// 4. 
const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
console.log("4) Суммарная стоимость:", totalPrice);

// 5. 
const hasCheap = products.some(p => p.price < 1000);
console.log("5) Есть товар дешевле 1000:", hasCheap);

// 6. 
const shortProducts = products.map(p => ({ name: p.name, price: p.price }));
console.log("6) Название и цена:", shortProducts);

// 7. 
const allAbove500 = products.every(p => p.price > 500);
console.log("7) Все дороже 500:", allAbove500);

// 8. 
const monitorIndex = products.findIndex(p => p.name === "Монитор");
console.log("8) Индекс Монитора:", monitorIndex);

// 9. 
const sortedByPrice = [...products].sort((a, b) => a.price - b.price);
console.log("9) Отсортированные по цене:", sortedByPrice);

// 10. 
const inStockCount = products.filter(p => p.inStock).length;
console.log("10) Количество товаров в наличии:", inStockCount);

// 11. 
const productStrings = products.map(p => `${p.name} — ${p.price} сом`);
console.log("11) Строки товаров:", productStrings);

// 12. 
const mostExpensive = products.reduce((max, p) => (p.price > max.price ? p : max), products[0]);
console.log("12) Самый дорогой товар:", mostExpensive);

// 13. 
const totalInStockPrice = products.filter(p => p.inStock).reduce((sum, p) => sum + p.price, 0);
console.log("13) Сумма товаров в наличии:", totalInStockPrice);

// 14.
const discountedProducts = products.map(p => ({ ...p, price: p.price * 0.9 }));
console.log("14) Товары со скидкой 10%:", discountedProducts);

// 15. 
const hasKeyboard = products.some(p => p.name === "Клавиатура");
console.log("15) Есть  ли Клавиатура:", hasKeyboard);


console.log("========== 2.1 ==========");

const students = [
  { name: "Айгуль", grade: 85, active: true },
  { name: "Бек",    grade: 42, active: false },
  { name: "Дана",   grade: 91, active: true },
  { name: "Эрлан",  grade: 67, active: true },
  { name: "Мария",  grade: 38, active: false }
];

// 1. 
const studentNames = students.map(s => s.name);
console.log("1) Имена студентов:", studentNames);

// 2. 
const goodStudents = students.filter(s => s.grade > 60);
console.log("2) Оценка выше 60:", goodStudents);

// 3. 
const firstLow = students.find(s => s.grade < 50);
console.log("3) Первый с оценкой ниже 50:", firstLow);

// 4. 
const averageGrade = students.reduce((sum, s) => sum + s.grade, 0) / students.length;
console.log("4) Средняя оценка:", averageGrade);

// 5. 
const hasInactive = students.some(s => !s.active);
console.log("5) Есть неактивный студент:", hasInactive);

// 6. 
const allAbove30 = students.every(s => s.grade > 30);
console.log("6) Все больше 30:", allAbove30);

// 7.
const studentStrings = students.map(s => `${s.name}: ${s.grade} баллов`);
console.log("7) Строки студентов:", studentStrings);

// 8. 
const activeCount = students.filter(s => s.active).length;
console.log("8) Активных студентов:", activeCount);

// 9. 
const topStudent = students.reduce((max, s) => (s.grade > max.grade ? s : max), students[0]);
console.log("9) Студент с самой высокой оценкой:", topStudent);

// 10. 
const activeNames = students.filter(s => s.active).map(s => s.name);
console.log("10) Имена активных студентов:", activeNames);



console.log("========== 3.1 ==========");

const user = {
  id: 1,
  username: "coder_01",
  address: { city: "Бишкек", street: "Чуй 120" }
};

const { 
    username, 
    address: { city }, 
    country = "Кыргызстан" 
} = user;

console.log( username);
console.log( city);
console.log( country);


console.log("========== 3.2 ==========");

// 1
function average(...numbers) {
  const sum = numbers.reduce((total, num) => total + num, 0);
  return sum / numbers.length;
}
console.log(average(1, 2, 3));       
console.log( average(10, 20, 30, 40));

// 2
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArray = [0, ...arr1, ...arr2];
console.log("Объединённый массив:", combinedArray); 

// 3
const userCopy = { ...user, username: "code_02" };
console.log("Оригинал user:", user);
console.log("Копия userCopy:", userCopy);
console.log("Оригинал не изменился:", user.username === "coder_01");



console.log("========== 4.1 ==========");

const settings = { theme: "dark", fontSize: 16, notifications: true };

// 1
const settingsJSON = JSON.stringify(settings);
console.log( settingsJSON);

// 2
const parsedSettings = JSON.parse(settingsJSON);
console.log( parsedSettings.theme);


console.log("========== 4.2 ==========");

// 1
localStorage.setItem("settings", JSON.stringify(settings));
console.log('Объект settings сохранён в localStorage под ключом "settings"');

// 2
const storedSettingsRaw = localStorage.getItem("settings");
const storedSettings = JSON.parse(storedSettingsRaw);

// 3
console.log("Обьект из localStorage:", storedSettings);
console.log("fontSize из localStorage:", storedSettings.fontSize);
