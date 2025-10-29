import { MyInterface1 } from 'interface-package';

/**
 * Simple function that accepts MyInterface1 and logs some values.
 */
export function useInterface(obj: MyInterface1): string {
    const msg = `property1=${obj.property1}, property2=${obj.property2}`;
    console.log(msg);
    // call methods to demonstrate type usage
    obj.method1(obj.property1);
    const bool = obj.method2(obj.property2);
    return `called methods, method2 returned ${bool}`;
}
