// Python
// age = 34
// name = "Serhii"
// pi = 3.14;

// Java/ C#
// int age = 34;
// String name = "Serhii";
// float pi = 3.14f;
// const float MATH_PI = 3.14f;

// Javascript
let age = 34;
let name = "Serhii";
let pi = 3.14;

const MATH_PI = 3.14; // Best Pracitices use this option for variables most of the time
age = 'Boss'

console.log(`Hello ${name}`);

/// To launch the file: node index.js


// Python:
/* 
    def addTwoNumbers(a,b):
        return a + b
*/

// Java/ C#
/*
    int AddTwoNumbers(int a, int b){
        return a + b;
    }
*/

// Javascript
/*
    functiin AddTwoNumbers(a,b){
        return a + b;
    }


*/

function AddTwoNumbers(a,b){
    return a + b;
}

console.log(`2 + 5 = ${AddTwoNumbers(2,5)}`);

const student = {}; // created object
student.name = 'Serhii';
student.age = 34;

const student2 = {
    name: 'Andriy',
    age: 23
}

const student3 = {
    name: 'Oleg',
    age: 23,
    hobby: 'cars'
}

delete student3.hobby;

console.log(student);
console.log(student2);
console.log(student3);

// Python
/*
    marks = [95,90,75, 60]
    marks.append(100);
*/

// Java/C#
/*
    int[] marks = new int[4] { 95, 90, 75, 60};
    List<int> marks_list = new List<int>();
    marks_list.Add(95);
    marks_list.Add(90);
    marks_list.Add(75);
    marks_list.Add(60);
*/

// Javascript
let marks = [90, 95, 75,60];
marks.push(100);
console.log(marks);

// Python:
/*

    for i in range(0,5):
        print(i)

*/

// java/C#
/*
    for(int i = 0; i < 5; i ++){
        Console.WriteLine(i);
    }
*/


// Java script

for(let i = 0 ; i < marks.length; i++){
    console.log(`Mark=${marks[i]}`);
}


// Javascript array
let arrayOfEveryting = [10, 'Serhii',{ name: 'Fedotov'}];

let variableNull = null; // Nothing чи 0 
let variableUndefined = undefined; // Не існує цієї зміної

console.log(`Type of var: ${typeof variableNull}`)
console.log(`Type of var: ${typeof variableUndefined}`)


// For Each built-in

function printMark(mark, index){
    console.log(`Index: ${index} = ${mark}`);
}

const printMark2 = (mark, index)=>{
    console.log(`22 Index: ${index} = ${mark}`);
}

marks.forEach(printMark)
marks.forEach(printMark2)

// Production code
marks.forEach((mark, index)=>{
    console.log(`33 Index: ${index} = ${mark}`);
})

// Function filter wants to receive PREDICATE lambda function as paramater
const marksToReceiveAutomat = marks.filter(mark=> mark >= 90);
console.log(marksToReceiveAutomat);

// Request to server to receive all students 
// JSON format
// J - javascript
// S - serializable - може бути текстом 
// O - object
// N - notation
function getAllStudents(){
    return [
        {
            name:'Maksim',
            mark: 60
        },{
            name:'Tetyana',
            mark: 70
        }
        ,{
            name:'Viktor',
            mark: 90
        }
        ,{
            name:'Olha',
            mark: 65
        },{
            name:'Denys',
            mark: 80
        },{
            name:'Radion',
            mark: 70
        },{
            name:'Vitaly',
            mark: 95
        },
        ,{
            name:'Bad guy',
            mark: 15
        }
    ]
}

// fake server request
const allStudents = getAllStudents();

const repeatExamStudents = allStudents
                            .filter(student=> student.mark< 60)
                            .map(student=>`${student.name} didn't ready for exam`)
console.log(`Not ready for exam:`);
console.log(repeatExamStudents)

const student5RankMarks = allStudents
.filter(student => student.mark >= 60)
.map(student=>{

    if(student.mark >= 95){
        return `${student.name} received A+`;
    }else if(student.mark >= 90){
        return `${student.name} received A`;
    }else if(student.mark >= 75){
        return `${student.name} received b`;
    }else if(student.mark >= 60){
        return `${student.name} received C`;
    }
})
console.log(`5 rank marks exam results:`);
console.log(student5RankMarks);

const student5RankHTML = allStudents
.filter(student => student.mark >= 60)
.map(student=>{

    if(student.mark >= 95){
        return `<tr><td>${student.name}</td><td>A+</td></tr>`;
    }else if(student.mark >= 90){
        return `<tr><td>${student.name}</td><td>A</td></tr>`;
    }else if(student.mark >= 75){
        return `<tr><td>${student.name}</td><td>B</td></tr>`;
    }else if(student.mark >= 60){
        return `<tr><td>${student.name}</td><td>C</td></tr>`;
    }
})
console.log(`5 rank marks exam results:`);
console.log(student5RankHTML);

// Python
/*
    class Car: 
        // Constructor
        def __init__(self, name, year):
            self.name = name
            self.year = year

        def drive(speed):
            print("{self.name} drive with speed: {speed}")

    mercedez = Car('mercedez',1987);
    mercedez.drive(10);
*/

// Java/C#
/*

    class Car{
        private string name;
        private int year;
        
        public Car(string name, int year){
            this.name = name;
            this.year = year;
        }


        public void Drive(float speed){
            Console.WriteLine($"{this.name} drives with speed: {speed}");
        }
    }

    Car mercedez = new Car('mercedez',1987);
    mercedez.Drive(10);

*/

// javascript

class Car{
    constructor(name, year){
        this.name = name;
        this.year = year;
    }

    drive(speed){
        console.log(`Car: ${this.name} drives with speed: ${speed}`)
    }
}

class Audi extends Car{

}

const mercedez = new Car('mercedez',1987);
mercedez.drive(10);


function carDrive(car, speed){
            console.log(`Car: ${car.name} drives with speed: ${speed}`)
}
carDrive({name:'mercedez'},10);

const audi = new Audi('audi',1231);
audi.drive(15);