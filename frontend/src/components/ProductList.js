import React, {useEffect, useState} from 'react';
export default function ProductList(){
  const [items, setItems] = useState([]);
  useEffect(()=>{
    fetch('http://localhost:5000/api/products')
      .then(r=>r.json())
      .then(setItems)
      .catch(console.error);
  },[]);
  return (
    <div>
      {items.map(p=> (
        <div key={p._id} style={{border:'1px solid #ddd', padding:10, margin:10}}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <b>₹{p.price}</b>
        </div>
      ))}
    </div>
  );
}