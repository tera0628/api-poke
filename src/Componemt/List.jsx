function List({ id, name, gazo, irogazo, handleDelete }) {
  return (
    <>
      <div>
        <p>No.{id}</p>
        <p>名前{name}</p>
        <img src={gazo} />
        <img src={irogazo} />
        <button onClick={handleDelete}>削除</button>
      </div>
    </>
  );
}
export default List;
