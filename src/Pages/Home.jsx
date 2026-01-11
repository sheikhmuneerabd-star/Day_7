import { useEffect, useState } from "react"
import ProductList from "../Components/ProductList"
import GetProductApi from "../Services/GetProductApi"
import Pagination from "../Components/Pagination";
import Navbar from "../Components/Navbar";

function Home() {
  const [productData, setProductData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const productApiSystem = async () => {
    try {
      setLoading(true);
      let res = await GetProductApi();
      setProductData(res.data.products);
      setLoading(false);
      console.log(import.meta.env.VITE_URL_NAME);
      
    } catch (error) {
      setError(error);
    }
  }

  useEffect(() => {
    productApiSystem();
    console.log(currentPosts);
  }, []);
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 5;

  const filtered = productData.filter((product) => (
    product.title.toLowerCase().includes(search.toLowerCase())
  ))

  const indexOfLast = currentPage * itemPerPage;
  const indexOfFirst = indexOfLast - itemPerPage;
  const currentPosts = filtered.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filtered.length / itemPerPage);

  if(loading) return (
  <div className="d-flex justify-content-center align-items-center">
    <h5 className="spinner-border text-primary"></h5>
  </div>
  )

  if(error) return <h5 className="text-center">Something went wrong</h5>

  return (
    <div className="container-fluid">
        <Navbar search={search} setSearch={setSearch} />
        {currentPosts.length === 0 ? (<h3>Product not found!</h3>) : (<ProductList productData={currentPosts} />)}
        <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  )
}

export default Home