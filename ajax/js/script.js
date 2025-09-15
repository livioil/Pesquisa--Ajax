// ---------------------
// IMPORTANTE
// ---------------------
// Nesta versão o site FUNCIONA sem precisar de servidor local (XAMPP, WAMP, Live Server etc).
// Isso é possível porque os dados estão armazenados diretamente em variáveis JavaScript.
// Assim, basta abrir o arquivo index.html no navegador com duplo clique.
//
// Mas atenção: isso NÃO é o uso real de AJAX.
// O AJAX de verdade buscaria os dados de arquivos externos (ex: brasil.json, italia.json),
// só que navegadores bloqueiam esse tipo de requisição quando a página é aberta via file://.
// Por isso aqui fazemos uma "simulação" usando objetos locais que imitam JSON.
//
// Ou seja:
// - Estrutura dos dados continua no formato JSON.
// - A ideia do AJAX é representada (trabalhar com dados externos).
// - Mas aqui não há requisição assíncrona de verdade, pois tudo já está embutido no código.

// ---------------------
// "JSON" simulado em variáveis locais
// ---------------------
const brasil = {
    "jogadoras": [
        { "nome": "Gabi Guimarães", "posicao": "Ponteira" },
        { "nome": "Rosamaria Montibeller", "posicao": "Oposta" },
        { "nome": "Macris Carneiro", "posicao": "Levantadora" }
    ]
};

const italia = {
    "times": [
        { "nome": "Imoco Volley Conegliano", "titulos": "8 Campeonatos Italianos" },
        { "nome": "Savino Del Bene Scandicci", "titulos": "2 Copas da Itália" },
        { "nome": "Igor Gorgonzola Novara", "titulos": "1 Champions League" }
    ]
};

$("#brasil").click(function() {
    // Aqui, em vez de chamar $.ajax(), usamos os dados da variável local "brasil".
    let html = "<h2>Seleção Brasileira de Vôlei</h2><ul>";

    brasil.jogadoras.forEach(function(j) {
        html += "<li><b>" + j.nome + "</b> - Posição: " + j.posicao + "</li>";
    });

    html += "</ul>";
    $("#conteudo").html(html);
});

$("#italia").click(function() {
    // Mesma lógica, mas com os dados da variável "italia".
    let html = "<h2>Vôlei Italiano</h2><ul>";

    italia.times.forEach(function(t) {
        html += "<li><b>" + t.nome + "</b> - Títulos: " + t.titulos + "</li>";
    });

    html += "</ul>";
    $("#conteudo").html(html);
});
