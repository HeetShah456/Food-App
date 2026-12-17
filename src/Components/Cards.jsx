
import React, { useState } from 'react'
import {Link} from "react-router-dom"
import {FaHeart} from "react-icons/fa"

const simpleNextArrow=(props)=>{
  const {className,style,onClick}=props;
  return(
    <div className={className} style={{...style,display:"block",background:"red"}}
     onClick={onClick}>Next</div>
    
  )
}


const simplePrevArrow=(props)=>{
  const {className,style,onClick}=props;
  return(
    <div className={className} style={{...style,display:"block",background:"green"}}
     onClick={onClick}>Prev</div>
    
  )
}
const Cards = ({ item }) => {
    const [isHeartFilled, setHeartFilled] = useState(false);

const handleHeartClick = () => {
    setHeartFilled(prev => !prev);
};
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
       <div
  className={`absolute right-3 top-3 z-10 cursor-pointer bg-secondary rounded-full p-3 ${
    isHeartFilled ? "text-rose-500" : "text-white"
  }`}
  onClick={handleHeartClick}
>
  <FaHeart className="h-5 w-5" />
</div>
        <Link to={`/menu/${item._id}`}>
      <figure>
       <img
  src={item.image || "/images/home/category/img2.png"}
  alt={item.title}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = "/images/home/category/img2.png";
  }}
  className="h-52 w-full object-cover hover:scale-105 transitioin-all duration-200 md:h-50"
/>
      </figure>
</Link>
      <div className="card-body">
        <h2 className="card-title">{item.title}</h2>
        <Link to={`/menu/${item._id}`}></Link>
        <p>{item.description}</p>

        <div className="card-actions justify-between items-center mt-2">
          <h5 className="font-semibold">
            <span className="text-sm text-red">$</span>
            {item.price}
          </h5>

          <button className="btn text-white bg-blue">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cards
