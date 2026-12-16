// Базовий конструктор: спільні властивості для Teacher і Student
function Person(name) {
  this.name = name;
  this.courses = [];
}

// Спільні методи в прототипі Person (не дублюються в кожному об'єкті)
Person.prototype.addCourse = function (course) {
  if (!this.courses.includes(course)) {
    this.courses.push(course);
  }
};

Person.prototype.showCourses = function () {
  const titles = this.courses.map(c => c.title).join(", ") || "немає курсів";
  console.log(`${this.name}: ${titles}`);
};

// Course: назва курсу, список студентів, метод додавання студента
function Course(title) {
  this.title = title;
  this.students = [];
}

Course.prototype.addStudent = function (student) {
  if (!this.students.includes(student)) {
    this.students.push(student);
    student.addCourse(this); // курс з'являється і у списку студента
  }
};

Course.prototype.showStudents = function () {
  const names = this.students.map(s => s.name).join(", ") || "немає студентів";
  console.log(`Курс "${this.title}": ${names}`);
};

// Teacher наслідує Person
function Teacher(name) {
  Person.call(this, name); // успадковуємо властивості
}
Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

// Метод Teacher: додати курс викладачеві
Teacher.prototype.addCourse = function (course) {
  Person.prototype.addCourse.call(this, course);
  course.teacher = this;
};

// Student наслідує Person
function Student(name) {
  Person.call(this, name);
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// Метод перегляду курсів студента
Student.prototype.viewCourses = function () {
  console.log(`Студент ${this.name} відвідує курси:`);
  this.showCourses();
};

// ---------- Тестування ----------
const js = new Course("JavaScript");
const html = new Course("HTML і CSS");

const teacher = new Teacher("Ігор Тупичак");
teacher.addCourse(js);
teacher.addCourse(html);

const andriy = new Student("Андрій");
const olena = new Student("Олена");

js.addStudent(andriy);
js.addStudent(olena);
html.addStudent(andriy);

teacher.showCourses();
js.showStudents();
html.showStudents();
andriy.viewCourses();
olena.viewCourses();

// Перевірка прототипного наслідування
console.log("teacher instanceof Person:", teacher instanceof Person);
console.log("andriy instanceof Person:", andriy instanceof Person);
console.log("Метод showCourses спільний:", teacher.showCourses === andriy.showCourses);
console.log("Курс JS веде:", js.teacher.name);
