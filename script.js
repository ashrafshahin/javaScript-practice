// sum only numbers...
const arr = [2, 4, 6, 8]
const sum = () => {
    return arr.reduce((acc, val) => acc + val, 0)
};
console.log(sum());

// number and string merge together...
const arr2 = ['shahin', '-', 200, '-', 'homa', '-', 500, '+', 400]
const demo = () => {
    return arr2.reduce((acc, val) => acc + val)
};
console.log(demo());

// number nibo...
const arr3 = ['shahin', 200, 'homa', 400, 800]
const demo2 = () => {
    const num = Number => isNaN(Number) ? 0 : Number;
    return arr3.reduce((a, b) => num(a) + num(b));

};
console.log(demo2());

// String nibo... number akta string hoye gese...
const arr4 = ['shahin', 300, 'homa', 600, 900]
const demo3 = () => {
    const str = String => isNaN(String) ? '' : String;
    return arr4.reduce((acc, val) => str(acc) + str(val));
};
console.log(demo3());


// String and numbersob chole asche...
const arr5 = ['shahin', 300, 'homa', 600, 900]
const demo4 = () => {
    
    return arr4.filter((acc, val) => acc + val);
};
console.log(demo4());


