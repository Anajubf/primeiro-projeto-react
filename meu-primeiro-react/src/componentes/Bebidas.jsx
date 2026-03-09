function Bebidas() {
    const bebidas = [{ id: 1, nome: "Suco de Maracujá", preco: 8.0}, {id: 2, nome: "Suco de Morango", preco: 12.0}]

    
  /*       return (
      <>
            <ul>
                <li>{bebida1.nome} - R$ {bebida1.preco}</li>
                <li>{bebida2.nome} - R$ {bebida2.preco}</li>
            </ul>
        </>
    );
}*/

return (
    <>
    <ul>
        {bebidas.map((bebida) =>
        <li key={bebida.id} > {bebida.nome} - R$ {bebida.preco.toFixed(2)}</li>)}
    </ul>

    </>
)
}

export default Bebidas;