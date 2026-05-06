type Transformable = string | number | boolean;

function formatValue(val: Transformable): string | number | boolean {
  if (typeof val === "string") return val.toUpperCase();
  if (typeof val === "number") return val * 10;
  if (typeof val === "boolean") return !val;
  return "";
}

function getLength(val: string | string[] | number[]): number {
  if (typeof val === "string") {
    return val.length;
  } else if (Array.isArray(val)) {
    return val.length;
  }
  return 0;
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `Name:${this.name} ,Age:${this.age}`;
  }
}

type Book = {
  title: string;
  rating: number;
};

function filterByRating(items: Book[]): Book[] {
  return items.filter((book) => book.rating >= 4);
}

const books = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive === true);
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): string {
  return `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${book.isAvailable ? "Yes" : "No"}`;
}

function getUniqueValues(
  arr1: (string | number)[],
  arr2: (string | number)[],
): (string | number)[] {
  const combinedArr = [...arr1, ...arr2];
  const result: (string | number)[] = [];

  for (let i = 0; i < combinedArr.length; i++) {
    let found = false;

    for (let j = 0; j < result.length; j++) {
      if (combinedArr[i] === result[j]) {
        found = true;
        break;
      }
    }

    if (!found) {
      const val = combinedArr[i];
      if (val !== undefined) {
        result.push(val);
      }
    }
  }

  return result;
}

interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) return 0;

  return products.reduce((total, product) => {
    const basePrice = product.price * product.quantity;
    const discountAmount = product.discount
      ? (basePrice * product.discount) / 100
      : 0;
    return total + (basePrice - discountAmount);
  }, 0);
}

const products = [
  { name: "Pen", price: 10, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];
