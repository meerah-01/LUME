import './Product.css'
import product1 from '../../assets/sweater.JPG'
import product2 from '../../assets/heel.JPG'
import product3 from '../../assets/shirt.JPG'
import product4 from '../../assets/brown-vest.JPG'

import collection1 from '../../assets/coat.JPG'
import collection2 from '../../assets/scandals.JPG'
import collection3 from '../../assets/trousers.jpeg'
import { useEffect, useState } from 'react'


export function Product ({setCart}) {

  const [isAdded, setIsAdded] = useState(null);

  const products = [
    {
    id: 1,
    name: 'Brown shirt',
    price: 400,
    image: product3
    },
    {
    id: 2,
    name: 'Brown Heel',
    price: 400,
    image: product2
    },
    {
    id: 3,
    name: 'Cream Knit Sweater',
    price: 200,
    image: product1
    },
    {
    id: 4,
    name: 'Brown vest',
    price: 500,
    image: product4
    }
]

const addToCart = (product) => {
  setCart(prevCart => {
    const existingProduct = prevCart.find(
      item => item.id === product.id
    );

    if (existingProduct) {
      return prevCart.map(item =>
        item.id === product.id
          ? {...item, quantity: item.quantity + 1}
          : item
      );
    }
    return [...prevCart, {...product, quantity: 1}];
  });

}

 useEffect(() => {
     if (isAdded !== null) {
      const timer = setTimeout(() => {
        setIsAdded(null);
      }, 1000);
      return () => clearTimeout(timer);
     }
  }, [isAdded]);


const addCart = (product) => {
  addToCart(product);
  setIsAdded(product.id);
}


  return (
    <>
     <div className='productSection' id='products'>
       <div className='heading'>
        <h2>Bestsellers</h2>
       </div>
       <div className='products'>
        <div className='productCard'>
          <img src={product3} />
          <p className='productName'>Brown shirt</p>
          <p className='price'>$400</p>
          <button onClick={() => addCart(products[0])}>{isAdded === products[0].id ? 'ADDED' : 'ADD TO CART'}</button>
        </div>
        <div className='productCard'>
          <img src={product2} />
          <p className='productName'>Brown Heel</p>
          <p className='price'>$400</p>
          <button onClick={() => addCart(products[1])}>{isAdded === products[1].id  ? 'ADDED' : 'ADD TO CART'}</button>
        </div>
        <div className='productCard'>
          <img src={product1} />
          <p className='productName'>Cream Knit Sweater</p>
          <p className='price'>$200</p>
          <button onClick={() => addCart(products[2])}>{isAdded === products[2].id ? 'ADDED' : 'ADD TO CART'}</button>
        </div>
        <div className='productCard'>
          <img src={product4} />
          <p className='productName'>Brown Vest</p>
          <p className='price'>$500</p>
          <button onClick={() => addCart(products[3])}>{isAdded === products[3].id ? 'ADDED' : 'ADD TO CART'}</button>
        </div> 
       </div>
       <div className='collection'>
        <div className='heading'>
          <h2>Explore Collections</h2>
        </div>
        <div className='choices'>
          <div className='collectionCard'>
           <img src={collection1} />
           <div className='collectionInfo'>
            <p>Coats</p>
           </div>
          </div>
          <div className='collectionCard'>
            <img src={collection3} />
            <div className='collectionInfo'>
            <p>Trousers</p>
           </div>
          </div>
          <div className='collectionCard'>
            <img src={collection2} />
            <div className='collectionInfo'>
            <p>Sandals</p>
           </div>
          </div>
        </div>
       </div>
     </div>
    </>
  )
}