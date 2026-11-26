
function Pagination({
  totalpages,
  currentPage,
  setCurrentPage,
  rowPerPage,
  setRowPerPage,
}) {
  function renderBtn() {
    let btns = [];

    // First 2 pages
    for (let i = 1; i <= Math.min(2, totalpages); i++) {
      btns.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          className={`min-w-9 sm:min-w-10 ${
            i === currentPage
              ? "bg-slate-900 text-white border-[#0f172a] shadow-md shadow-slate-300 font-semibold"
              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:text-[#0f172a]"
          } px-3 sm:px-4 py-2 border text-xs sm:text-sm font-medium rounded-lg transition-all duration-200`}
        >
          {i}
        </button>,
      );
    }

    // Dots and last page
    if (totalpages > 2) {
      if (totalpages > 3) {
        btns.push(
          <span
            key="dots"
            className="px-1 sm:px-2 text-slate-400 font-bold select-none"
          >
            ...
          </span>,
        );
      }

      btns.push(
        <button
          key={totalpages}
          onClick={() => setCurrentPage(totalpages)}
          className={`min-w-9 sm:min-w-10 ${
            currentPage === totalpages
              ? "bg-slate-900 text-white border-[#0f172a] shadow-md shadow-slate-300 font-semibold"
              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:text-[#0f172a]"
          } px-3 sm:px-4 py-2 border text-xs sm:text-sm font-medium rounded-lg transition-all duration-200`}
        >
          {totalpages}
        </button>,
      );
    }

    return btns;
  }

  return (
    <div className="my-6 flex w-full flex-col items-center gap-4 px-2 sm:px-4">

      {/* Rows Per Page */}
      <div className="flex w-full flex-wrap items-center justify-center gap-2 sm:w-auto">
        <label
          htmlFor="rowsPerPage"
          className="text-xs font-medium text-slate-600 sm:text-sm"
        >
          Rows per page:
        </label>

        <select
          id="rowsPerPage"
          value={rowPerPage}
          onChange={(e) => {
            setRowPerPage(Number(e.target.value));
            setCurrentPage(1);
          }}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 outline-none transition focus:border-blue-500 sm:text-sm"
        >
          {[10, 20, 30, 50, 70, 100].map((limit) => (
            <option key={limit} value={limit}>
              {limit}
            </option>
          ))}
        </select>
      </div>

      {/* Pagination Controls */}
      <div className="flex w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2">

        {/* Prev Button */}
        <button
          onClick={() =>
            setCurrentPage((prev) => (prev > 1 ? prev - 1 : 1))
          }
          disabled={currentPage === 1 || totalpages === 0}
          className="whitespace-nowrap rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-medium text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-100 hover:text-[#0f172a] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-slate-700 sm:px-4 sm:text-sm"
        >
          ← Prev
        </button>

        {/* Page Numbers */}
        {renderBtn()}

        {/* Next Button */}
        <button
          onClick={() =>
            setCurrentPage((prev) =>
              prev < totalpages ? prev + 1 : totalpages
            )
          }
          disabled={currentPage === totalpages || totalpages === 0}
          className="whitespace-nowrap rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-medium text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-100 hover:text-[#0f172a] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-slate-700 sm:px-4 sm:text-sm"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default Pagination;
