import React from 'react';
import '../App.css';
import Listout from './Listout.jsx';
import ProductTemplate from './ProductTemplate.jsx';

function Content() {
  const [fetchData, setFetchData] = React.useState([]);

  React.useEffect(() => {
    fetching();
  }, []);

  function fetching() {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(json => setFetchData(json))
      .catch(err => console.error(err));
  }

  return (
    <div className="content common">
      {fetchData.length === 0 ? (
        <ProductTemplate />
      ) : (
        <Listout fd={fetchData} />
      )}
    </div>
  );
}

export default Content;
