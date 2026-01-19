import { Student } from "./Student";
import { Faculty } from "./Faculty";
import { Staff } from "./Staff";    

const student = new Student("Alice", 20, "123 Main St");
student.study();
student.displayAddress();               

console.log("--------------------------");
const faculty = new Faculty("Dr. Smith", 45, "456 College Ave");
faculty.teach();
faculty.displayAddress();   

console.log("--------------------------");  
const staff = new Staff("Mr. Johnson", 35, "789 University Blvd");
staff.work();
staff.displayAddress();     