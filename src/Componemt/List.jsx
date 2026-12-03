function List({ id, name, gazo, irogazo }) {
    return (
        <>
            <div>
                <p>No.{id}</p>
                <p>名前{name}</p>
                <img src={gazo}/>
                <img src={irogazo}/>
                <button>削除</button>
            </div>
        </>
    )

}
export default List