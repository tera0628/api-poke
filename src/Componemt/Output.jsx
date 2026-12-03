function Output({ pokeDate, handleOutput }) {

    return (
        <>
            <div>
                <p>No.{pokeDate.id}</p>
                <h2>{pokeDate.name}</h2>
                <img src={pokeDate.sprites.front_default} />
                <img src={pokeDate.sprites.front_shiny} />
                <button onClick={handleOutput}>追加</button>
            </div>
        </>
    )
}

export default Output