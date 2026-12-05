
// Backslash - Escape sequence

//Below atre the Examples- 

//single and double quote in the string
let greet = "Hello \"Nitin\"" 
console.log(greet);

let greet1 = 'Hello \'Ajay\''
console.log(greet1);

// If the string of backtick the no escape sequence required
let greet2 = `Hello 'Nitin' and "Ajay"`
console.log(greet2);

let greet4 = `Hello 
Nitin
Ajay`
console.log(greet4)

let greet5 = `Hello     Nitin`
console.log(greet5);

//new line (\n), tab (\t) and unicode character(\uxxx) in the string
let str1 = "Good \nMorning!!!"
console.log(str1);

let str2 = "Good\tMorning!!!"
console.log(str2);

let str3 = "Smile: \u263A"
console.log(str3);


// Writing a backslash itself inthe string
let strPath = "C:\\Users\\lawak\\Documents";
console.log(strPath);             // C:\Users\lawak\Documents


//Line continuation (rarely used) in string
let long  = "Hello \
world"
console.log(long);              // Hello world


// In template literals in string
let name = "Nitin";
console.log(`Hello ${name}\nWelcome`);
// Hello Nitin
// Welcome
console.log(`Price: \${100}`);   // Price: ${100}  (stops interpolation)