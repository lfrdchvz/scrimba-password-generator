const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

password1El = document.getElementById("password1-el");
password2El = document.getElementById("password2-el");

function generatePassword() {
    let password = "";
    for(let j = 1; j <= 2; j++){
        for(let i = 0; i < 15; i++) {
            let randomIndex = Math.floor( Math.random() * characters.length);
            password += characters[randomIndex];
        }
        if(j === 1) {
            password1El.textContent = password;
            password = "";
        } else {
            password2El.textContent = password;
        }
    }
}

function copiarPassword(elemento) {
    const texto = elemento.textContent;
    if (texto === "") {
        return; 
    }

    navigator.clipboard.writeText(texto)
        .then(() => {
            const passwordOriginal = texto; 
            
            elemento.textContent = "Contraseña copiada!";
            elemento.classList.add("copiado");

            setTimeout(() => {
                elemento.textContent = passwordOriginal;
                elemento.classList.remove("copiado");
            }, 1000);
        })
        .catch(err => {
            console.error("Error al copiar: ", err);
        });
}

