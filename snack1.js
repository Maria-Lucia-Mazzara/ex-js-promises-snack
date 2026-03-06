
// Ottieni il titolo di un post con una Promise.

// Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise
//  che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}

// salvo la chiamata fetch in una variabile così mi salvo la promise che mi ritorna il fetch 



function getPostTitle(id) {
    const promise = new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(res => res.json())
            .then(post => resolve(post.title))
            .catch(reject)
    })
    return promise
}

getPostTitle(1)
    .then(titolo => console.log(`questo è il titolo ${titolo}`))
    .catch(error => console.log(error))
