
function Search({searchHandler , text , setText}) {
  return (
     <div className="my-4 w-fit h-fit shadow-md rounded-xl border border-fuchsia-200">
        <input
          className="outline-none border p-2 border-indigo-200 text-gray-700 h-[2.8rem] w-[25rem] rounded-s-lg border-none"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="cursor-pointer p-2 hover:bg-purple-800 hover:text-white h-[2.8rem] transition-all rounded-e-lg border-none" onClick={searchHandler}>
          Search
        </button>
      </div>
  )
}

export default Search