let nomeInput = document.querySelector("#nomeInput")
let numeroInput = document.querySelector("#numeroInput")

let btnmostra = document.querySelector("#btnmostra")
let btnaggiungi = document.querySelector("#btnaggiungi")
let btnrimuovi = document.querySelector("#btnrimuovi")
let btnmodifica = document.querySelector("#btnmodifica")

let contenitore = document.querySelector("#contenitore")

let check = false;


let rubrica = {
    listacontatti : [
        {name : "mamma", number : "3473595702"},
        {name : "giovi", number : "3664008679"},
        {name : "zio paolo", number : "3489195671"}
    ],

    mostracontatti : function(){
        this.listacontatti.forEach((contatto)=>{
            let p = document.createElement("p")
            p.innerHTML = `${contatto.name}: ${contatto.number}`
            contenitore.appendChild(p)
        })
    },

    aggiungicontatti : function(nuovoNome, nuovoNumero){
        this.listacontatti.push({name : nuovoNome, number : nuovoNumero})
    },

    rimuovicontatti : function(nomerimosso){
        let filtro = this.listacontatti.filter(contatto => contatto.name != nomerimosso)
        this.listacontatti = filtro
    },

    modificacontatti : function(nome, numero){
        this.listacontatti.forEach(contatto =>{
            if(contatto.name == nome){
                contatto.number = numero
            }
        })
    }

}

btnmostra.addEventListener("click", ()=>{
    if(check == false){
        rubrica.mostracontatti()
        btnmostra.innerHTML = "Nascondi"
        check = true;
    }else{
        check = false;
        contenitore.innerHTML = ""
        btnmostra.innerHTML = "Mostra"
    }
})


btnaggiungi.addEventListener("click", ()=>{
    if(nomeInput.value != ""){
        rubrica.aggiungicontatti(nomeInput.value, numeroInput.value)
        nomeInput.value = ""
        numeroInput.value = ""
    }
})


btnrimuovi.addEventListener("click", ()=>{
    if(nomeInput != ""){
        rubrica.rimuovicontatti(nomeInput.value)
        nomeInput.value = ""
    }
})

btnmodifica.addEventListener("click", ()=>{
    if(nomeInput != ""){
        rubrica.modificacontatti(nomeInput.value, numeroInput.value)
        nomeInput.value = ""
        numeroInput.value = ""
    }
})


