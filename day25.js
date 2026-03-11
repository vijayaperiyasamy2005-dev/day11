// javascript in string
// student registration from validation
let name=" vijaya ";
console.log(name.trim());
let bird="duck";
console.log(bird.toUpperCase());
let word="hello world";
console.log(word.length);
let words="web application";
console.log(words.charAt(10));



//email username extractor
let email="vijayaperiyasamy2005@gmail.com";
console.log(email.substring(0,6));
console.log(email.toLowerCase());
console.log(email.length);

//product code formatter
let product1="skc";
let product2=" ab123cd ";
console.log(product2.trim());
console.log(product2.toUpperCase());
console.log(product1.concat(product2));


// replace 
let text1="hello world";
console.log(text1.replace("world","guys"));

//sentence word counter
let sentence="react is very powerful library";
console.log(sentence.split(" "));
console.log(sentence.length);
console.log(sentence.toUpperCase());

//file name processor
let filename="report_final_version_pdf";
let file=filename.split("_");
console.log(file);
console.log(file.join(","));
console.log(filename.toLowerCase());

//password hint generator
let password=" welcome123 ";
console.log(password.trim());
console.log(password.substring(3,7));
console.log(password.toLowerCase());



