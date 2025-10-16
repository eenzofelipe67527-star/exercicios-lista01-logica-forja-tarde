function botaoIDADE(){
    var idade = parseFloat(document.getElementById("idade").value)

      if(idade < 18){
        document.getElementById("res").textContent = "menor de idade"
}else{
        document.getElementById("res").textContent = "maior de idade"
}
}