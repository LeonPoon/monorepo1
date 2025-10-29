import { MyInterface1 } from 'interface-package';

export class MyClass implements MyInterface1 {
    property1: string

    property2: number

    constructor(prop1: string, prop2: number) {
        this.property1 = prop1;
        this.property2 = prop2;
    }

    method1(param: string): void {
        console.log(`method1 called with param=${param}`);
    }

    method2(param: number): boolean {
        console.log(`method2 called with param=${param}`);
        return param > 0;
    }
}
