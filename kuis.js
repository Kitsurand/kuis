// Class induk
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  calculateBonus() {
    return 0; // akan di-override
  }
}

// Karyawan Tetap: bonus 10%
class FullTimeEmployee extends Employee {
  calculateBonus() {
    return this.salary * 0.10;
  }
}

// Karyawan Kontrak: bonus 5%
class ContractEmployee extends Employee {
  calculateBonus() {
    return this.salary * 0.05;
  }
}

// Membuat objek
const budi = new FullTimeEmployee("Budi", 8000000);
const sita = new ContractEmployee("Sita", 6000000);

// Hitung dan tampilkan bonus
console.log("Bonus Budi:", budi.calculateBonus());
console.log("Bonus Sita:", sita.calculateBonus());

const total = budi.calculateBonus() + sita.calculateBonus();
console.log("Total Bonus:", total);
