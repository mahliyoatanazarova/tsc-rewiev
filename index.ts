
// // 1
// class Car {
//   model: string;
//   year: number;
//   color: string;

  
//   constructor(model: string, year: number) {
//     this.model = model;
//     this.year = year;
//     this.color = "oq"; // boshlang'ich rang
//   }

//   changeColor(newColor: string): void {
//     this.color = newColor;
//   }

//   displayInfo(): void {
//     console.log(`Mashina: ${this.model}, Yil: ${this.year}, Rang: ${this.color}`);
//   }
// }

// class Student {
//   firstName: string;
//   lastName: string;
//   grade: number;

//   constructor(firstName: string, lastName: string, grade: number) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.grade = grade;
//   }

//   getFullName(): string {
//     return `${this.firstName} ${this.lastName}`;
//   }

//   changeGrade(newGrade: number): void {
//     this.grade = newGrade;
//   }
// }


// // 2.
// class BankAccount {
//   private balance: number; 

//   constructor(startBalance: number = 0) {
//     this.balance = startBalance;
//   }

//   deposit(amount: number): void {
//     if (amount <= 0) {
//       console.log("Xato: summa 0 dan katta bo'lishi kerak!");
//       return;
//     }
//     this.balance += amount;
//     console.log(`${amount} so'm qo'shildi. Balans: ${this.balance}`);
//   }

//   withdraw(amount: number): void {
//     if (amount > this.balance) {
//       console.log(
//         `Xato: mablag' yetarli emas! Balans: ${this.balance}, so'raldi: ${amount}`
//       );
//       return;
//     }
//     this.balance -= amount;
//     console.log(`${amount} so'm yechildi. Balans: ${this.balance}`);
//   }
//   getBalance(): number {
//     return this.balance;
//   }
// }

// // 2
// class UserAccount {
//   public username: string;
//   private password: string;

//   constructor(username: string, password: string) {
//     this.username = username;
//     this.password = password;
//   }

//   changePassword(oldPassword: string, newPassword: string): void {
//     if (oldPassword !== this.password) {
//       console.log("Xato: eski parol noto'g'ri!");
//       return;
//     }
//     this.password = newPassword;
//     console.log("Parol muvaffaqiyatli o'zgartirildi.");
//   }

//   protected checkActivity(): string {
//     return `${this.username} hisobi faol.`;
//   }

//   showStatus(): void {
//     console.log(this.checkActivity());
//   }
// }
// class AdminAccount extends UserAccount {
//   checkAdminActivity(): void {
//     console.log("Admin tekshiruvi: " + this.checkActivity());
//   }
// }

// //////////////////

// // 3
// interface Animal {
//   name: string;
//   age: number;
//   speak(): void;
// }

// class Dog implements Animal {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }

//   speak(): void {
//     console.log(`${this.name} (${this.age} yosh): Vov-vov!`);
//   }
// }

// class Cat implements Animal {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }

//   speak(): void {
//     console.log(`${this.name} (${this.age} yosh): Miyov-miyov!`);
//   }
// }

// // 3
// interface RentalItem {
//   id: number;
//   name: string;
//   pricePerDay: number;
//   rentItem(days: number): void;
//   returnItem(): void;
// }

// class CarRental implements RentalItem {
//   id: number;
//   name: string;
//   pricePerDay: number;
//   private isRented: boolean = false;

//   constructor(id: number, name: string, pricePerDay: number) {
//     this.id = id;
//     this.name = name;
//     this.pricePerDay = pricePerDay;
//   }

//   rentItem(days: number): void {
//     if (this.isRented) {
//       console.log(`${this.name} allaqachon ijarada!`);
//       return;
//     }
//     this.isRented = true;
//     console.log(
//       `Mashina "${this.name}" ${days} kunga ijaraga berildi. Narxi: ${this.pricePerDay * days} so'm`
//     );
//   }

//   returnItem(): void {
//     if (!this.isRented) {
//       console.log(`${this.name} ijarada emas.`);
//       return;
//     }
//     this.isRented = false;
//     console.log(`Mashina "${this.name}" qaytarildi.`);
//   }
// }

// class HouseRental implements RentalItem {
//   id: number;
//   name: string;
//   pricePerDay: number;
//   private isRented: boolean = false;

//   constructor(id: number, name: string, pricePerDay: number) {
//     this.id = id;
//     this.name = name;
//     this.pricePerDay = pricePerDay;
//   }

//   rentItem(days: number): void {
//     if (this.isRented) {
//       console.log(`${this.name} allaqachon ijarada!`);
//       return;
//     }
//     this.isRented = true;
//     console.log(
//       `Uy "${this.name}" ${days} kunga ijaraga berildi. Narxi: ${this.pricePerDay * days} so'm`
//     );
//   }

//   returnItem(): void {
//     if (!this.isRented) {
//       console.log(`${this.name} ijarada emas.`);
//       return;
//     }
//     this.isRented = false;
//     console.log(`Uy "${this.name}" qaytarildi.`);
//   }
// }




// // 4
// abstract class Calculator {
//   abstract add(a: number, b: number): number;
//   abstract subtract(a: number, b: number): number;
//   abstract multiply(a: number, b: number): number;
// }

// class SimpleCalculator extends Calculator {
//   add(a: number, b: number): number {
//     return a + b;
//   }

//   subtract(a: number, b: number): number {
//     return a - b;
//   }

//   multiply(a: number, b: number): number {
//     return a * b;
//   }
// }

// // 4
// abstract class Shape {
//   name: string;

//   constructor(name: string) {
//     this.name = name;
//   }

//   abstract getArea(): number;
//   abstract getPerimeter(): number;
// }

// class Circle extends Shape {
//   radius: number;

//   constructor(radius: number) {
//     super("Doira");
//     this.radius = radius;
//   }

//   getArea(): number {
//     return Math.PI * this.radius * this.radius;
//   }

//   getPerimeter(): number {
//     return 2 * Math.PI * this.radius;
//   }
// }

// class Rectangle extends Shape {
//   width: number;
//   height: number;

//   constructor(width: number, height: number) {
//     super("To'rtburchak");
//     this.width = width;
//     this.height = height;
//   }

//   getArea(): number {
//     return this.width * this.height;
//   }

//   getPerimeter(): number {
//     return 2 * (this.width + this.height);
//   }
// }



// // 5
// class Counter {
//   static count: number = 0;

//   constructor() {
//     Counter.count++;
//   }
// }

// // 5
// class Logger {
//   private static instance: Logger | null = null;
//   private logs: string[] = [];

  
//   private constructor() {}

//   static getInstance(): Logger {
//     if (Logger.instance === null) {
//       Logger.instance = new Logger();
//     }
//     return Logger.instance;
//   }

//   log(message: string): void {
//     const time = new Date().toLocaleTimeString();
//     this.logs.push(`[${time}] ${message}`);
//   }

//   showLogs(): void {
//     console.log("--- Loglar ---");
//     this.logs.forEach((entry) => console.log(entry));
//   }
// }

// /////////////////////////



// interface IAccount {
//   deposit(amount: number): void;
//   withdraw(amount: number): void;
//   checkBalance(): number;
// }

// abstract class Account implements IAccount {
//   accountNumber: string;
//   holderName: string;
//   protected balance: number;

//   constructor(accountNumber: string, holderName: string, balance: number = 0) {
//     this.accountNumber = accountNumber;
//     this.holderName = holderName;
//     this.balance = balance;
//   }

//   deposit(amount: number): void {
//     if (amount <= 0) {
//       console.log("Xato: summa 0 dan katta bo'lishi kerak!");
//       return;
//     }
//     this.balance += amount;
//     console.log(`${this.holderName}: ${amount} so'm qo'shildi. Balans: ${this.balance}`);
//   }

//   withdraw(amount: number): void {
//     if (amount > this.balance) {
//       console.log(`${this.holderName}: mablag' yetarli emas! Balans: ${this.balance}`);
//       return;
//     }
//     this.balance -= amount;
//     console.log(`${this.holderName}: ${amount} so'm yechildi. Balans: ${this.balance}`);
//   }

//   checkBalance(): number {
//     return this.balance;
//   }

//   abstract getRole(): string;
// }


// class CustomerAccount extends Account {
//   isActive: boolean = true;

//   getRole(): string {
//     return "Mijoz";
//   }

 
//   showMyBalance(): void {
//     if (!this.isActive) {
//       console.log(`${this.holderName}: hisob yopilgan!`);
//       return;
//     }
//     console.log(`${this.holderName}, sizning balansingiz: ${this.balance} so'm`);
//   }


//   changeMyName(newName: string): void {
//     this.holderName = newName;
//     console.log(`Ism o'zgartirildi: ${newName}`);
//   }
// }


// class AdminAccount extends Account {
//   private customers: CustomerAccount[] = [];

//   getRole(): string {
//     return "Admin";
//   }

//   addCustomer(customer: CustomerAccount): void {
//     this.customers.push(customer);
//     console.log(`Admin: ${customer.holderName} tizimga qo'shildi.`);
//   }

//   closeAccount(accountNumber: string): void {
//     const customer = this.customers.find((c) => c.accountNumber === accountNumber);
//     if (!customer) {
//       console.log("Admin: bunday hisob topilmadi!");
//       return;
//     }
//     customer.isActive = false;
//     console.log(`Admin: ${customer.holderName} hisobini yopdi.`);
//   }
// }


// class Product {
//   name: string;
//   price: number;
//   category: string;

//   constructor(name: string, price: number, category: string) {
//     this.name = name;
//     this.price = price;
//     this.category = category;
//   }

//   getFinalPrice(): number {
//     return this.price;
//   }
// }

// class DiscountedProduct extends Product {
//   discountPercent: number;

//   constructor(name: string, price: number, category: string, discountPercent: number) {
//     super(name, price, category);
//     this.discountPercent = discountPercent;
//   }

//   calculateDiscount(): number {
//     return (this.price * this.discountPercent) / 100;
//   }

//   getFinalPrice(): number {
//     return this.price - this.calculateDiscount();
//   }
// }


// function calculateTotal(products: Product[]): number {
//   let total = 0;
//   for (const product of products) {
//     total += product.getFinalPrice();
//   }
//   return total;
// }

// // =====================================================
// // O'yin loyiha
// // =====================================================

abstract class Character {
  name: string;
  health: number;

  constructor(name: string, health: number) {
    this.name = name;
    this.health = health;
  }

  abstract attack(target: Character): void;
  abstract defend(damage: number): void;

  isAlive(): boolean {
    return this.health > 0;
  }
}

class Warrior extends Character {
  armor: number = 5;

  constructor(name: string) {
    super(name, 120);
  }

  attack(target: Character): void {
    const damage = 15;
    console.log(`${this.name} (Jangchi) qilich bilan urdi! (${damage} zarar)`);
    target.defend(damage);
  }

  
  defend(damage: number): void {
    const realDamage = Math.max(damage - this.armor, 0);
    this.health -= realDamage;
    console.log(`  ${this.name} zirh bilan himoyalandi. Olgan zarar: ${realDamage}. Jon: ${Math.max(this.health, 0)}`);
  }
}

class Mage extends Character {
  mana: number = 30;

  constructor(name: string) {
    super(name, 90);
  }

  attack(target: Character): void {
    if (this.mana >= 10) {
      this.mana -= 10;
      const damage = 25;
      console.log(`${this.name} (Sehrgar) olov to'pi otdi! (${damage} zarar, mana: ${this.mana})`);
      target.defend(damage);
    } else {
      this.mana += 10; 
      console.log(`${this.name} (Sehrgar) manasi tugadi, kuch yig'ayapti...`);
    }
  }

  defend(damage: number): void {
    const realDamage = Math.floor(damage / 2);
    this.health -= realDamage;
    console.log(`  ${this.name} sehrli qalqon ishlatdi. Olgan zarar: ${realDamage}. Jon: ${Math.max(this.health, 0)}`);
  }
}

function fight(first: Character, second: Character): void {
  console.log(`\n=== JANG: ${first.name} vs ${second.name} ===`);
  let round = 1;

  while (first.isAlive() && second.isAlive()) {
    console.log(`\n-- ${round}-raund --`);
    first.attack(second);
    if (!second.isAlive()) break;
    second.attack(first);
    round++;
  }

  const winner = first.isAlive() ? first : second;
  console.log(`\nG'olib: ${winner.name}!`);
}

