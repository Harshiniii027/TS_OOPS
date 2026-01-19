import { Person } from "./Person";
export class Faculty extends Person {
    constructor(name: string, age: number, address: string) {
        super(name, age, address);
    }   
    teach(): void {   
        console.log(`${this.name} is teaching.`);
    }
    displayAddress(): void {
        console.log(`Faculty Address: ${this.address}`);
    }
}