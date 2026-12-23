// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import Card from './components/Card';
// import Navbar from './components/Navbar';

// const App = () => {

//   const [product, setProduct] = useState([]);

//   const getData = async () => {
//     try {
//       const response = await axios.get("https://dummyjson.com/products");
//       console.log(response)
//       setProduct(response.data.products);
//     } catch (error) {
//       console.error("Data fetch nahi hua:", error);
//     }
//   };

//   useEffect(() => {
//     getData();
//   }, []);

//   return (

//     <div>
//       <Navbar />
//       <Card product={product} setProduct={setProduct}/>
//     </div>
//   );
// };

// export default App;



import axios from 'axios';
import React, { useState } from 'react';
import Card from './components/Card';
import Navbar from './components/Navbar';

const App = () => {

  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;

  const getData = async (pageNumber) => {
    setLoading(true);
    try {
      const skip = (pageNumber - 1) * limit;
      const response = await axios.get(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      );
      setProduct(response.data.products);
      setPage(pageNumber);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    }
    setLoading(false);
  };

  return (
    <div>
      <Navbar />

      <button
        onClick={() => getData(1)}
        className="block mx-auto my-6 px-6 py-2 bg-slate-900 text-white rounded-full hover:bg-amber-400 hover:text-slate-900 transition cursor-pointer"
      >
        Get Products
      </button>

      {loading ? (
        <h1 className="text-center">Loading...</h1>
      ) : (
        <Card product={product} setProduct={setProduct} />
      )}

      {product.length > 0 && (
        <div className="flex justify-center items-center gap-4 my-6">
          

          <button
            onClick={() => getData(page - 1)}
            disabled={loading || page === 1}
            className="px-4 py-2 bg-slate-900 text-white rounded disabled:opacity-40"
          >
            Prev
          </button>

          <span>Page {page}</span>

          <button
            onClick={() => getData(page + 1)}
            disabled={loading || product.length < limit}
            className="px-4 py-2 bg-slate-900 text-white rounded disabled:opacity-40"
          >
            Next
          </button>


        </div>
      )}
    </div>
  );
};

export default App;