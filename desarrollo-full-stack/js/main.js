console.log("Hola desde js");

async function getData() {
    const elemento1 = document.getElementById("elemento1");
    console.log(elemento1);
    try {
        const response = await fetch("https://swapi.info/api/");
        console.log(response);
        const data = await response.json();
        console.log(data);
        const h1 = document.createElement("h1");
        const textoH1 = document.createTextNode(JSON.stringify(data));
        h1.appendChild(textoH1);
        console.log(h1)
        elemento1.appendChild(h1)
        //elemento1.innerHTML = JSON.stringify(data);
    } catch(error){
        console.log(error)
    };
    
}

document.addEventListener("DOMContentLoaded", () => {
    const elemento1 = document.getElementById("elemento1");
    console.log(elemento1);

    getData()
});


/*
    fetch("https://swapi.info/api/").then((response) => {
        console.log(response);
        return response.json();
    })
    .then((data ) => {
        console.log(data);
    });
});
*/
