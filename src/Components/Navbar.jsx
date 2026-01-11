
function Navbar({ search, setSearch }) {
  return (
    <div>
        <nav className="mt-2">
          <div className="row">
            <div className="col-1"></div>
            <div className="col-6">
              <h3>Product Store App</h3>
            </div>
            <div className="col-4">
              <input className="form-control" value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search..." />
            </div>
          </div>
        </nav>
    </div>
  )
}

export default Navbar