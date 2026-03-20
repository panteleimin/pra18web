class Shape {
    constructor (color){
        this.color = color;
    }
}

class Circle extends Shape {

    constructor(color, r){
        super(color);
        this.r = r;
    }

    area(){
        return this.r*this.r*Math.PI;
    }

    perimeter(){
        return 2*this.r*Math.PI;
    }
}

class Rectangle extends Shape {
    constructor(color, a){
        super(color);
        this.a = a;
    }

    area(){
        return this.a*this.a;
    }

    perimeter(){
        return 4*this.a;
    }
}

const rectangle = new Rectangle("червоний", 4);
const circle = new Circle("Синій", 3);

console.log(`Круг: колір ${circle.color}, радіус ${circle.r}, периметр ${circle.perimeter()}, площа ${circle.area()}`);
console.log(`Квадрат: колір ${rectangle.color}, радіус ${rectangle.a}, периметр ${rectangle.perimeter()}, площа ${rectangle.area()}`);