import React, { useEffect,useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from '../../Components/Cards';
const SpecialDishes = () => {
    const [recipies,setRecipies]=useState([]);
    const slider=React.useRef(null);
    useEffect(()=>{
      fetch("/menu.json").then((res)=>res.json()).then((data)=>{
        const specials=data.filter((item) => item.category==="popular")
        setRecipies(specials);
      })
    },[])
     var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ],
    nextArrow : <simpleNextArrow/>,
    prevArrow : <simplePrevArrow/>
  };
  return (
    <div className='section-container my-20 relative'>
      
        <div className="text-left">
            <p className="subtitle text-center">Special Dishes</p>
            <h2 className="title md:w-[520px]">Enjoy delicious meals</h2>
      </div>
     <div className="flex justify-between items-center w-full mb-10">
  <button
    onClick={() => slider?.current?.slickPrev()}
    className="btn rounded-full text-red border-4 border-black rounded-xl"
  >
    Prev
  </button>

  <button
    onClick={() => slider?.current?.slickNext()}
    className="btn rounded-full  text-red border-4 border-black rounded-xl"
  >
    Next
  </button>
</div>
      <Slider  ref={slider} {...settings}>
        {
            recipies.map((item,i)=>(
                <Cards key={i} item={item}/>
            ))
        }
         
      </Slider>
    
    </div>
  )
}

export default SpecialDishes
