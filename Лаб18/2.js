class Student {
    constructor (name, age, grade){
        this.name = name;
        this.age = age;
        this.grade = grade;
    };

    study() {
        console.log(`Студент ${this.name}, вік ${this.age}, має оцінку ${this.grade} з 5`);
};
}


student1 = new Student("Іван", 17, 4);
student2 = new Student("Павло", 18, 5);
student3 = new Student("Петро", 17, 4);
student4 = new Student("Тарас", 17, 5);

student1.study();
student2.study();
student3.study();
student4.study();