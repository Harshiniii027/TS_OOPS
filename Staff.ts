import { Person } from "./Person";      
export class Staff extends Person {
    constructor(name: string, age: number, address: string) {
        super(name, age, address);

    }   
    work(): void {   
        console.log(`${this.name} is working.`);
    }  
    displayAddress(): void {
        console.log(`Staff Address: ${this.address}`);      
    } 
}