let sigla ="";


var botaoCadastrar = document.querySelector("#btnAdicionar");
botaoCarregar.addEventListener("click", function(e){
    e.preventDefault();
   
    let nome = document.getElementById("nome").value;
    let data_nasc = document.getElementById("data").value;
    let estado = document.getElementById("estados").value;
    let cidade = document.getElementById("cidade").value;
    let endereco = document.getElementById("endereco").value;

})

function enviaRequest() {
    let url = "https://servicodados.ibge.gov.br/api/v1/localidades/estados";
    let html = '';
    fetch(url).then(response => response.json())
        .then((json) => {
            console.log(json);
            json.sort(function(a,b){
                return a.nome < b.nome? -1 : a.nome > b.nome ? 1 : 0;
            });
            for (let i = 0; i < json.length; i++) {
                html += "<option value = '"+json[i].sigla+"'>"+json[i].nome + "</option>";
            }
            console.log(html);
            let div = document.getElementById("estados");
            div.innerHTML = html;
            div.addEventListener('change', function(){
                sigla = div.value;
                console.log(sigla);
                enviaCidade();
            })
            
        })

        .catch((erro) => {
            let div = document.getElementById("estados");
            console.log(erro);
            div.innerHTML = "Página Inexistente.";
        })

}
function enviaCidade() {
    let url = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados/'+ sigla + '/municipios';
    let html = '';
    fetch(url).then(response => response.json())
        .then((json) => {
            console.log(json);
            json.sort(function(a,b){
                return a.nome < b.nome? -1 : a.nome > b.nome ? 1 : 0;
            });
            for (let i = 0; i < json.length; i++) {
                html += "<option value = '"+json[i].id+"'>"+json[i].nome + "</option>";
            }
            console.log(html);
            let div = document.getElementById("cidade");
            div.innerHTML = html;
        })

        .catch((erro) => {
            let div = document.getElementById("cidade");
            console.log(erro);
            div.innerHTML = "Página Inexistente.";
        })
        
}