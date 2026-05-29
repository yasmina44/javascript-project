class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    eat() {
        console.log(this.name + " is eating");
    }
}

// Inheritance
class Cat extends Animal {
    constructor(name, age, color) {
        super(name, age);
        this.color = color;
    }

    sound() {
        console.log(this.name + " says Meow");
    }
}

let cat1 = new Cat("Black Cat", 3, "Black");

console.log(cat1);

cat1.eat();
cat1.sound();