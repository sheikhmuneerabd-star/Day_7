
function Pagination({ totalPages, currentPage, setCurrentPage }) {
  return (
    <div className="d-flex justify-content-center">
        {Array.from({length: totalPages}, (_, i) => (
            <button 
                key={i}
                className={`btn mx-1 ${currentPage === i + 1 ? 'btn-primary' : 'btn-outline-primary'}`} 
                onClick={() => setCurrentPage(i + 1)}
            >
                {i + 1}
            </button>
        ))}
    </div>
  )
}

export default Pagination