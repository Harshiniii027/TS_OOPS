import { Person } from "./Person";
export class Student extends Person {
    constructor(name: string, age: number, address: string) {
        super(name, age, address);
    }
    study(): void {   
        console.log(`${this.name} is studying.`);
    }  
    displayAddress(): void {
        console.log(`Student Address: ${this.address}`);
    }
}