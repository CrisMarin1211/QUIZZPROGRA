const replaceAt = (string, character, index) => {
    return string.substring(0, index) + character + string.substring(index + character.length); 
}

const words = ['manzana', 'perro', 'tomate', 'agua', 'casa', 'estrella', 'fresa','camiseta','blanco','azul'];
const secretword =  words[Math.floor(Math.random() * words.length)];
let hiddenWord = secretword.replace(/./g, '_ ');
let vidas = 6 

document.querySelector('.HiddenWord-line').innerHTML = hiddenWord; 

const evaluateword = () => {
  const letter = document.querySelector('input').value.toLowerCase(); 
    if (letter === "") {
    alert("Por favor ingresa una letra.");
    return;
  }

  let error = true

  for (let i = 0; i <secretword.length; i++){ 
    if( secretword [i] === letter){
      hiddenWord = replaceAt (hiddenWord, letter, i*2); 
      error = false; 
    }
  }

    if (error) { 
    vidas--;
    document.querySelector('.vidas').innerText = `vidas: ${vidas}`; 
  }


  document.querySelector('.HiddenWord-line').innerHTML = hiddenWord; 
  document.querySelector('input').value = ""; 

  if(!hiddenWord.includes("_")){ 
    alert('¡Felicidades has ganado!')
    location.reload();
  }

  if (vidas === 0) { 
    alert(`Perdiste - La palabra era: ${secretword}`);
    location.reload(); 
  }
 }



document.querySelector('button').addEventListener('click', evaluateword); 


