type Produto = {
    id: number;
    nome: string;
    preco: number;
    categoria: string;
    emEstoque: boolean;
};

const produtos: Produto[] = [
{
    id: 1,
    nome: "Esponja",
    preco: 3.0,
    categoria: "Limpeza",
    emEstoque: true,
},
{
    id:2,
    nome: "Ford Ka",
    preco: 30000,
    categoria: "Automóvel",
    emEstoque: false,
},
{
    id: 3,
    nome: "Detergente Veja",
    preco: 5.0,
    categoria: "Limpeza",
    emEstoque: false,
},
{
    id: 4,
    nome: " Iphone 4",
    preco: 350.50,
    categoria: "Eletrônicos",
    emEstoque: true,
}
];

function exibirProduto(produto: Produto): string {
    //Formata o preço no padrão brasileiro: R$ 5.99
    const precoFormatado = produto.preco.toLocaleString("pt-br", {
        style: "currency",
        currency: "BRL",
    })
    //Define ícone e texto conforme disponibilidade 
    const status = produto.emEstoque ? " Disponível " : " Indisponível ";
    //Monta e retorna a astring final
    return `[${produto.categoria}] ${produto.nome} - ${precoFormatado} ${status}`;
}

console.log ("=== catálogo de Produtos ===\n");
for (const produto of produtos) {
    console.log(exibirProduto(produto));
}