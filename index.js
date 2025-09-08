const tall = [21, 78, 2, 913, 521, 6, 74, 99, 67]

// Oppgave 1

tall.forEach(element => {
    console.log(element);
    
});

// Oppgave 2

tall.reverse().forEach(element => {
    console.log(element);
    
});

// Oppgave 3

tall.map((v, i) => console.log(v, i));

// Oppgave 4

var summen = tall.reduce((a,b) => a+b)
console.log(summen);
var gjennomsnitt = summen / tall.length
console.log(gjennomsnitt);

// Oppgave 5
var størst = tall[0]
var minst = tall[0]

for (let i = 0; i < tall.length; i++) {
    temp = tall[i+1]    
    if (størst < temp){
        størst = temp
        
    }

}
console.log(størst);

for (let i = 0; i < tall.length; i++) {
    temp = tall[i+1]    
    if (minst > temp){
    minst = temp
        
    }

}
console.log(minst);


// Oppgave 6
let arrKvadrat = []
function kvadratArr(array) {
    for (let i = 0; i < array.length; i++) {
        arrKvadrat.push(array[i] ** 2)       
    }
    return arrKvadrat
}

console.log(kvadratArr(tall))

// Oppgave 7
let arrPartall = []
function partallArr(array) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 === 0) {
            arrPartall.push(array[i])
        }
    }
    return arrPartall
}

console.log(partallArr(tall))

// Oppgave 8
var målVerdi = 2;


for (let i = 0; i < tall.length; i++) {
    if (tall[i] == målVerdi) {
        console.log("-------------------ahsdhasjdhkjsa");
        console.log(tall);
        console.log(tall.indexOf(målVerdi));
        
    }
    
}

// Oppgave 9

let ingenDuplikater = new Set()

tall.forEach(tall => {
    ingenDuplikater.add(tall)
})

console.log(ingenDuplikater)