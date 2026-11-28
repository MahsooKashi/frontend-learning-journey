"use strict";
const products = [
    { name: "Notebook", price: 4.5, stock: 10 },
    { name: "Pen", price: 1.2, stock: 0 },
    { name: "Backpack", price: 30, stock: 3 }
];
function totalValue(tVal) {
    let total = 0;
    for (const t of tVal) {
        total += t.price * t.stock;
    }
    return total;
}
console.log(totalValue(products)); // 135
console.log(totalValue([])); // 0
