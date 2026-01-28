let valor1 = document.querySelector('input');
let mensagem = document.querySelector('#mensagem');
let item = document.querySelector('li');
let Lista = document.createElement('ul');
let botao = document.createElement('button');
let calculadora = document.querySelector('button');






// função principal que engloba o botao adionar//
function adicionar() {
    if (valor1.value.trim()  !== "") {
        let li = document.createElement('li');
        li.textContent = valor1.value;
        document.getElementById('itemList').appendChild(li);
        mensagem.textContent = `${valor1.value}: item adicionado com sucesso!`;
        mensagem.className = 'sucesso';
        

    } else {
        mensagem.textContent = "Por favor adicione um item";
        mensagem.className = 'erro';
       
        







 
     



        

    }


      
        }

    




// botao excluir//

function remove(){
    let itemList = document.getElementById('itemList');
    if(itemList .lastElementChild){
    itemList.removeChild(itemList.lastElementChild);
    mensagem.textContent =" item removido com sucesso!"
    className ="sucesso"
    }else{
     mensagem.textContent ="adicione um item"
     className ="erro"
    }
}








