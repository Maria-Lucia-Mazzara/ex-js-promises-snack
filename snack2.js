// Crea la funzione lanciaDado() che restituisce una Promise 
// che, dopo 3 secondi, genera un numero casuale tra 1 e 6. 
// Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

function lanciaDado() {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            const number = Math.floor(Math.random() * 6) + 1;
            const number2 = Math.floor(Math.random() * 100) + 1;
            if (number2 <= 20) {
                reject(new Error('inceppato!'))
            }
            else {
                resolve(number)
            }
        }, 3000)
    })
    return promise
}

lanciaDado().then(result => console.log(`ho generato questo numero: ${result}`))
    .catch(error => console.error(error))