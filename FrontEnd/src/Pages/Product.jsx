import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext.jsx'
import {useParams} from 'react-router-dom'
import Breadcrums from '../Components/BreadCrums/Breadcrums.jsx';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay.jsx';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox.jsx';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts.jsx';

const Product = () => {
  const {all_product} = useContext(ShopContext);

  // Below is the id that we gave in the Route i.e: /product/:id 
  const {id} = useParams();
  const product = all_product.find((e) => e.id === Number(id))

  return (
    <div>
      {product && <Breadcrums product={product} />}
      {product && <ProductDisplay product={product}/>}
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  )
}

export default Product
