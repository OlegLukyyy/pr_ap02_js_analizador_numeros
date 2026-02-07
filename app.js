numbers = document.querySelector("#input");
button = document.querySelector("#button");
message = document.querySelector("#result");
let array;

button.addEventListener("click", function () {
  array = numbers.value.split(",");
  if (isValid(array)) {
    showAnalysis(analyze(array));
  } else {
    showError();
  }
});

function showAnalysis(results) {
  message.innerHTML = "Numeros introducidos: ";
  for (let i = 0; i < array.length; i++) {
    message.innerHTML += array[i] + " ";
  }
  message.innerHTML +=
    "<br>Total: " +
    results[0] +
    "<br>" +
    "Positivos: " +
    results[1] +
    "<br>" +
    "Negativos: " +
    results[2] +
    "<br>" +
    "Ceros: " +
    results[3] +
    "<br>" +
    "Mayor: " +
    results[4] +
    "<br>" +
    "Menor: " +
    results[5];
}

function analyze(array) {
  /*
    0 = cantidad total
    1= postitivos
    2= negativos
    3= cero
    4= el mayor 
    5= el menor
    */

  // RELLENAMOS DE 0 PORQUE POR EL CONTRARIO LOS VALORES SERAN UNDEFINED
  let results = new Array(6).fill(0);
  results[0] = array.length;
  results[4] = array[0];
  results[5] = array[0];
  for (let i = 0; i < array.length; i++) {
    if (array[i] > 0) {
      results[1]++;
    } else if (array[i] < 0) {
      results[2]++;
    } else {
      results[3]++;
    }
    if (array[i] > results[4]) {
      results[4] = array[i];
    }
    if (array[i] < results[5]) {
      results[5] = array[i];
    }
  }
  return results;
}

function isValid(array) {
  //NO ES POSIBLE HACER if (array.length === 0) YA QUE SI SE DEJA VACIO TOMARÁ UN VALOR VACÍO Y NO DEVOLVERÁ FALSE
  if (array.length === 1 && array[0] === "") {
    return false;
  }
  for (let i = 0; i < array.length; i++) {
    if (isNaN(array[i])) {
      return false;
    }
    array[i] = Number(array[i]);
  }
  return true;
}

function showError() {
  message.innerHTML = "El contenido a analizar no es valido";
  message.classList.replace("valid", "notvalid");
  setTimeout(() => {
    message.innerHTML = "";
    message.classList.replace("notvalid", "valid");
  }, 2000);
}
