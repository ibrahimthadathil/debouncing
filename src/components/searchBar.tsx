import  { useEffect, useState } from 'react';


export default function SearchListingUI() {
  const [searchTerm, setSearchTerm] = useState('');
  const [products,setProducts] = useState<[{price:string,id:string,category:string,title:string}]>()
  useEffect(()=>{
        (async()=>{
        const response = await fetch("https://dummyjson.com/products?limit=15");
        const data = await response.json();
        console.log(data.products);
        
        setProducts(data)
        })()
   
  },[])




  return (
   <>
   <div>hello</div>
   </>
  );
}