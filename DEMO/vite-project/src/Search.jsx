function Search({buscarCiudad}){


    return(
        <>
            <input
                type="text"
            />
            <button onClick={buscarCiudad}> Buscar Ciudad </button>
        </>
    )
}

export default Search