// // var, let, const – sabse basic cheez

// // Declaration aur Initialization
// // var a;              // sirf declare kiya, value abhi nahi di → undefined hota hai
// // var a = 12;         // declare + value daal di, koi error nahi

// // let a = 12;
// // let b = 2;
// // agar same block mein dobara let a likha to error aayega (re-declare nahi kar sakte)

// // const dulaha = "raja";
// // const dulhin = "rani";
// // dulaha = "rani";     // ❌ error! const ko change nahi kar sakte, pakka fixed rehta hai


// // Scope samjho bhai
// // 1. Global scope → poore program mein kahin bhi use kar sakte
// // 2. Function scope → sirf function ke andar
// // 3. Block scope → {} ke andar hi rahega

// var globalWala = 100;      // yeh sab jagah chalega

// function abc() {
//     var local = 12;        // sirf is function ke andar hi milega
//     // bahar use karoge to nahi milega
// }

// // block scope example
// {
//     let blockWala = 25;    // sirf is {} ke andar hi kaam karega
// }
// // bahar console.log(blockWala) → error


// // var block ko ignore karta hai
// {
//     var leak = 50;
// }
// console.log(leak);         // 50 print ho jayega (var bahar nikal aata hai)


// // function ke andar var function scope follow karta hai
// function test() {
//     if(true) {
//         var c = 12;
//     }
//     console.log(c);        // 12 print hoga (function ke andar hai to chalega)
// }


// // Re-declaration aur Re-assignment

// // var mein sab allowed hai
// var p = 12;
// p = 13;                // change kar sakte
// var p = 100;           // dobara bhi declare kar sakte, koi error nahi

// // let mein re-assign to kar sakte, lekin re-declare nahi
// let q = 12;
// q = 15;                // allowed
// // let q = 20;         // ❌ error – dobara declare nahi kar sakte


// // Temporal Dead Zone (TDZ) – let aur const ke saath dikkat
// console.log(num);         // ❌ error – Cannot access 'num' before initialization
// let num = 100;

// // TDZ = block shuru hone se lekar let/const likhne tak ka area
// // JS ko pata hai variable hai, lekin value abhi nahi de sakta


// // Hoisting kya scene hai
// console.log(a);           // undefined aayega
// var a = 12;

// // let/const bhi hoist hote hain lekin TDZ mein rehte hain
// // console.log(b);        // error
// // let b = 20;


// // Data types – 2 type ke main

// // Primitive (pass by value – real copy milta hai)
// let m = 12;
// let n = m;
// m = m + 2;
// console.log(m);     // 14
// console.log(n);     // 12 (alag copy bana)

// // Reference (pass by reference – original ka address milta hai)
// let obj = {
//     name: "avinash",
//     age: 20
// };

// let obj2 = obj;
// obj2.name = "changed";

// console.log(obj.name);    // changed
// console.log(obj2.name);   // changed (dono same cheez ko point kar rahe)


// // Symbol – unique value banane ke liye
// let sym1 = Symbol("id");
// let sym2 = Symbol("id");
// console.log(sym1 == sym2);   // false (kabhi equal nahi hote)


// // Dynamic typing – JS mein type fix nahi hota
// let kyaBhi = 12;
// kyaBhi = true;
// kyaBhi = "avinash bhai";
// kyaBhi = [];
// kyaBhi = null;
// kyaBhi = undefined;
// // sab chalega, koi restriction nahi



//type coercion->concept jisme aapka ek type automatically convert ho jata hai

// "5"+1 output->51