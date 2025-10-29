/* eslint-disable @typescript-eslint/no-namespace */
export namespace com {
    export namespace codepowered {
        export namespace npm {
            export namespace toy1 {
                export interface MyInterface1 {
                    property1: string;
                    property2: number;
                    method1(param: string): void;
                    method2(param: number): boolean;
                }
            }
        }
    }
}

// Also export a top-level alias for easier imports:
export type MyInterface1 = com.codepowered.npm.toy1.MyInterface1;

// No runtime default export: namespaces are types only.
