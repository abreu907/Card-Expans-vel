const { useState } = React;

function ProdutoCard({ produto }) {
    const [aberto, setAberto] = useState(false);

    return (
        <div 
            className={`card ${aberto ? "aberto" : ""}`} 
            onClick={() => setAberto(!aberto)}
        >
            <img className="img-produto" src={produto.imagem} alt={produto.nome} />

            <h2>{produto.nome}</h2>
            <p className="preco">R$ {produto.preco}</p>

            {aberto && (
                <div className="mais-info">
                    <p>{produto.descricao}</p>
                </div>
            )}
        </div>
    );
}

function App() {
    const produtos = [
        {
            nome: "Iphone 17",
            preco: "12.598,95",
            descricao: "Conheça o iPhone 17. Câmera frontal Center Stage. Ceramic Shield de última geração. Tela ProMotion de 6,3 polegadas. Chip A19. Cinco cores lindas.",
            imagem: "https://m.media-amazon.com/images/I/51k0qRQFcuL._AC_SX522_.jpg"
        },
        {
            nome: "Tablet Samsung Galaxy Tab S10 Lite",
            preco: "2.234,39",
            descricao: "Com 128GB e 8GB de RAM, o Galaxy Tab S10 FE é perfeito para fotos, anotações e documentos.",
            imagem: "https://mirandacomputacao.jetassets.com.br/produto/multifotos/49894-3_49894.jpg"
        },
        {
            nome: "Samsung Galaxy Buds Core",
            preco: "309,99",
            descricao: "Fones Samsung com alta qualidade de áudio e design confortável.",
            imagem: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRozqe6pbu5RMPKCPOOYdDrBRzkBViaX-v-4Mrc83JMLepdsEJo7nDebtw12flfuY0sCLkWAQsiVJLKhXa19q9c07lLtpTndvWwdhwKtaiAXFqsgFkNKat48oqWhgUeCJPECGUMA6NiUbg&usqp=CAc"
        }
    ];

    return (
        <div className="container">
            {produtos.map((p, index) => (
                <ProdutoCard key={index} produto={p} />
            ))}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
