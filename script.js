const btnGeradorDeSenha = document.getElementById("gerarSenha")
const inptSenhaGerada = document.getElementById("senhaGerada")

const inputNumber = document.getElementById("inputNumber")
const checkUperCase= document.getElementById("checkUperCase")
const checkNumber= document.getElementById("checkNumber")
const checkCharsSpecial= document.getElementById("checkCharsSpecial")

btnGeradorDeSenha.addEventListener("click", gerarSenhaAleatoria)
// Função feita para gerar senha
function gerarSenhaAleatoria(){

    let chars = "abcdefghijklmnopqrstuvwxyz"; // Caracteres predefinido
        // Condição para verificar se marcou alguma box (se sim o caractere escolhido é adicionado na variavel chars)
        if(checkUperCase.checked) {
            chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        }
    
        if(checkNumber.checked) {
            chars += "0123456789"
        }
    
        if(checkCharsSpecial.checked) {
            chars += "/@!#|?$&*"
        }

    let resultPassword = "" ;
    // Loop para ver quantos caracteres o user vai querer (se nada escolhido inicia com 10)
    for(i = 0; i < Number(inputNumber.value || 10); i++){
        resultPassword += chars.charAt(Math.floor(Math.random() * chars.length)) // Pega a constante chars e com a sintaxe Math faz a senha aleatoria.
    };
    document.getElementById("senhaGerada").value = resultPassword;

}