import {FiSearch} from "react-icons/fi";

function SearchBar() {
  return (
    <div className="max-w-4xl mx-auto px-6 mt-10">
      <div className="flex items-center bg-zinc-900 border border-zinc -700 rounded-xl overflow-hidden">

        <input
          type="text"
          placeholder="Search your favourite game..."
          className="w-full bg-transparent text-white px-5 py-4 outline-none"
      />

      <button className="bg-purple-600 hover:bg-purple-700 px-6 py-4 transition">
          <FiSearch size={22} color="white" />
      </button>
    </div>
    </div>
  );
}

export default SearchBar;