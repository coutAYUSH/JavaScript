/**
 A closure is created when a function remembers the variables from its outer scope,
  even after that outer function has finished executing.
 */




const Outer = () => {
    let myval = 5; // local scope variable

    
    console.log(myval);

    const Inner = () => {
        myval += 5;
        console.log(myval);
    }

    return Inner;
}

const result = Outer();

result();
result();
result();
