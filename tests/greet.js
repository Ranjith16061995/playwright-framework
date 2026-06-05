const person = {
    name: 'Alice',
    age: 30,
    greet: function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }               
}


person.greet();
console.log(person.name);




function ranjith()
{
    return "hello world"
}

console.log(ranjith());


let greet = function(name)
{
    return `hello ${name}`
}   
console.log(greet("Alice"));