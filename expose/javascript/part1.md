1. values added: 20
2. final result: 20
3. Since even if the var result is declared in if statement, it can still be accessed outside of it in the function which will potentially lead to data polluting.
4. values added: 20
5. ReferenceError: result is not defined, because varieble result is a "let" variable type that declared inside if scope and cant be access outside the scope. 
6. TypeError: Assignment to constant variable, since result is a constant and at line 7 the code tried to asign new values.
7. ReferenceError: result is not defined, because varieble result is a "const" variable type that declared inside if scope and cant be access outside the scope. 
