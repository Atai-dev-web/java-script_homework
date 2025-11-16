// // Выведение в консоль
// var a = "Hello"
// var b = 10
// var c

// console.log(c);
// console.log(Boolean(""));
// console.log(Boolean("a"));

// console.log(b / "hello");
// console.log(typeof(b));
// console.log(typeof(a));


// Калькулятор
var input = prompt("Ведите сумму покупки:")
var amount = Number(input)
var discount = 0

if (amount < 0) {
    console.log("Ошибка");
} else if (amount < 100) {
    discount = 0
} else if (amount >= 100 && amount <= 500) {
    discount = 5
} else if (amount >500 && amount <= 1000) {
    discount = 10
} else if (amount > 1000) {
    discount = 15
}

var price = amount - (amount * discount / 100)
price = price.toFixed(2)

console.log("Сумма:" + price);
