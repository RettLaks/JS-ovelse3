document.getElementById("sjekkOppgave1").addEventListener("click", function() {
    let navn = document.getElementById("navn").value;
    let output = document.getElementById("oppgave1svar");
    let res = []

    navn = navn.toLowerCase()
    let toNavn = navn.split(" ")
    for (let i = 0; i < toNavn.length; i++) {
        let tempNavn = toNavn[i].split("")
        tempNavn[0] = tempNavn[0].toUpperCase()
        tempNavn = tempNavn.join("");
        res.push(tempNavn);
    }
    res = res.join(" ");
    output.innerHTML = res;
})

document.getElementById("sjekkOppgave2").addEventListener("click", function() {
    let setning = document.getElementById("setning").value;
    let output = document.getElementById("oppgave2svar");

    setning = setning.split(" ")
    output.innerHTML = setning.length
})

document.getElementById("sjekkOppgave3").addEventListener("click", function() {
    let setning = document.getElementById("aA").value;
    let svar = document.getElementById("oppgave3svar");

    setning = setning.replace(/[Aa]/gm, "@")

    svar.innerHTML = setning;
})

document.getElementById("sjekkOppgave4").addEventListener("click", function() {
    let ord = document.getElementById("ord").value;
    let svar = document.getElementById("oppgave4svar");

    ord = ord.split("").sort().join("");
    svar.innerHTML = ord
})

document.getElementById("sjekkOppgave5").addEventListener("click", function() {
    let palin = document.getElementById("palindrom").value;
    let svar = document.getElementById("oppgave5svar");

    let palin1 = palin.split(" ").join("").split("").reverse().join("")
    let palin2 = palin.split(" ").join("").split("").join("")
    console.log(palin1);
    if(palin2 == palin1) {
        svar.innerHTML = `${palin} er et palindrom`
    } else {
        svar.innerHTML = `${palin} er ikke et palindrom`
    }
})

document.getElementById("sjekkOppgave6").addEventListener("click", function() {
    let tekst = document.getElementById("tekst").value;
    let tegn = document.getElementById("tegn").value;
    let svar = document.getElementById("oppgave6svar");
    let count = 0;

    let tekst1 = tekst.split("");
    for (let i = 0; i < tekst1.length; i++) {
        if (tekst[i] == tegn) count++
    }
    svar.innerHTML = `${tekst} inneholder ${tegn} ${count} gang(er)`
})

document.getElementById("sjekkOppgave7").addEventListener("click", function() {
    let tekst = document.getElementById("norskeVokaler").value;
    let svar = document.getElementById("oppgave7svar");
    let count = 0;

    let tekst1 = tekst.split("")
    for (let i = 0; i < tekst1.length; i++) {
        if (/[aeiouyæøåAEIOUYÆØÅ]/.test(tekst1[i])) {
            count++
        }
    }
    svar.innerHTML = `${tekst} inneholder norske vokaler ${count} ganger.`
})

document.getElementById("sjekkOppgave8").addEventListener("click", function() {
    let tekst = document.getElementById("ikkeGjentas").value;
    let svar = document.getElementById("oppgave8svar")
    let funnet = false;

    let tekst1 = tekst.split("")
    for (let i = 0; i < tekst1.length; i++) {
        if (tekst1.indexOf(tekst1[i]) == tekst1.lastIndexOf(tekst1[i])) {
            svar.innerHTML = tekst1[i]
            funnet = true
            break
        }
    }
    if (!funnet) {
        svar.innerHTML = "Ingen"
    }
})