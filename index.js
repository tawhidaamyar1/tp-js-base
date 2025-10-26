// 🔹 Exercice 1 : Déclaration de variables
var x = 5;      // var → portée globale (visible dans toute la fonction)
let y = 10;     // let → portée de bloc
const z = 15;   // const → constante, non modifiable

console.log(x);
console.log(y);
console.log(z);


// 🔹 Exercice 2 : Portée (Scope) - var vs let
function testScope() {
  if (true) {
    var a = "var visible partout";           // visible dans toute la fonction
    let b = "let visible ici seulement";     // visible seulement dans ce bloc
    console.log(b); // ✅ Déplacé ici → visible dans le bloc
  }

  console.log(a); // OK → var a est visible
  // console.log(b); // ❌ b n'est plus visible ici
}
testScope();


// 🔹 Exercice 3 : Fonctions classiques et fléchées
function sayHello(name) {
  return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Tawhida"));
console.log(sayHelloArrow("Tawhida"));
// Remarque : Les deux donnent le même résultat,
// mais la fonction fléchée est plus concise.


// 🔹 Exercice 4 : Objet et mot-clé "this"
const person = {
  name: "Sara",

  // Méthode classique → "this" fait référence à l’objet courant
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },

  // Fonction fléchée → "this" ne fait pas référence à l’objet
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();      // Bonjour Sara
person.sayHelloArrow(); // Bonjour undefined


// 🔹 Exercice 5 : Tableaux et opérations de base
const fruits = ["pomme", "banane", "orange"];

fruits.push("kiwi"); // ajoute un élément à la fin
console.log(fruits); // ["pomme", "banane", "orange", "kiwi"]

fruits.pop(); // supprime le dernier élément ("kiwi")
console.log(fruits); // ["pomme", "banane", "orange"]

// Création d’un autre tableau numérique
const nums = [1, 2, 3, 4, 5];
console.log(nums);


// 🔹 Exercice 6 : Fonctions sur les tableaux
// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));

// Trouve le premier nombre > 3
console.log(nums.find(n => n > 3));

// Vérifie s’il y a des nombres négatifs
console.log(nums.some(n => n < 0));

// Vérifie si tous les nombres sont positifs
console.log(nums.every(n => n > 0));




// 🔹 Exercice 9 : Async/Await avec API
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}
getUsers();


// 🔹 Exercice 10 : Heure et template literal
const userName = "Ali"; // changé le nom pour éviter doublon
const hour = new Date().getHours();
console.log(`Bonjour ${userName}, il est ${hour}h`);


// 🔹 Exercice 11 : Opérateur spread et rest
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));

// Exercice 12
const settings12 = { theme: null };
console.log(settings12.theme ?? "light");

const user12 = { profile: { email: "x@y.com" } };
console.log(user12.profile?.email);
console.log(user12.address?.city);

// Exercice 13
const settings13 = { theme: null };
console.log(settings13.theme ?? "light");

const user13 = { profile: { email: "x@y.com" } };
console.log(user13.profile?.email);
console.log(user13.address?.city);


