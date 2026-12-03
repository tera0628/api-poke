function Input({ text, setText, handleInput }) {

    return (
        <>
            <div>
                <h1>ポケモン図鑑</h1>
                <input
                    placeholder="番号を入力するのじゃ"
                    onChange={(e) => setText(e.target.value)}
                    value={text}
                />
                <button onClick={handleInput}>検索</button>
            </div>
        </>
    )
}

export default Input
