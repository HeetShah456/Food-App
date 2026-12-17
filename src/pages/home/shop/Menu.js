
import React, { useEffect, useState } from 'react'
import Cards from '../../../Components/Cards';
import {FaFilter} from "react-icons/fa"
const Menu = () => {
    const[menu,setMenu]=useState([]);
    const[filteredItem,setFilteredItem]=useState([]);
    const [selectedCategory,setSelectedCategory]=useState("all");
    const[sortOption,setSortOption]=useState("default");
    const[currentPage,setCurrentPage]=useState(1);
    const[itemsPerPage]=useState(8);
// Extract unique categories from menu.json
const categorySet = new Set(menu.map((item) => item.category));

// Convert Set into array and add All
const categories = ["all", ...categorySet];

    //loading 
    useEffect(()=>{
        const fetchData=async ()=>{
            try{
                const response=await fetch("/menu.json");
                const data=await response.json();
                setMenu(data);
                setFilteredItem(data);
            }
            catch(error){
             console.log("Error fetch")
            }
        }
        fetchData();
    },[])

    // filtering data based on the category
    const filteredItems=(category)=>{
        const filtered=category==="all"? menu: menu.filter((item)=>item.category===category)
        setFilteredItem(filtered);
        setSelectedCategory(category);
        setCurrentPage(1);
    }
        
    //show data function
    const showAll=()=>{
        setFilteredItem(menu);
        setSelectedCategory("all");
        setCurrentPage(1);
    }

    const handleSortChange=(option)=>{
        setSortOption(option);
        let sortedItems=[...filteredItem];

        switch(option){
            case "A-Z":
                sortedItems.sort((a,b)=>a.title.localeCompare(b.title));
                break;
            case "Z-A":
                sortedItems.sort((a,b)=>b.title.localeCompare(a.title));
                break;

            case "High to Low":
                sortedItems.sort((a,b)=>b.price-a.price);
                break;

            case "Low to High":
                sortedItems.sort((a,b)=>a.price-b.price);
                break;    
            default:
                break; 
        }
        setFilteredItem(sortedItems);
        setCurrentPage(1);
    }

   const indexOfLastItem=currentPage*itemsPerPage;
   const indexOfFirstItem=indexOfLastItem-itemsPerPage;
   const currItems=filteredItem.slice(indexOfFirstItem,indexOfLastItem);
   const paginate=(pageNumber)=>{
    setCurrentPage(pageNumber);
   }
    return (
    <div>
        {/* menu banner */}
       <div className='section-container bg-gradient-to-r from-green-500 to-purple-500'>

      <div className='py-16 md:py-20 flex flex-col md:flex-row justify-center items-center gap-10'>

        {/* Left Section */}
        <div className="text-center space-y-8 px-4">

          <h2 className='text-5xl md:text-6xl lg:text-7xl font-bold leading-tight'>
            Get the tastiest <span className='text-blue'>Food</span> ever
          </h2>

          <p className='text-xl md:text-2xl lg:text-3xl font-semibold leading-relaxed md:w-4/5 mx-auto'>
            Where each bite gives you the taste of Indian Spices
          </p>

          <button className="btn bg-red px-10 text-xl font-bold text-white rounded-full">
            Order Now
          </button>

        </div>

        {/* Right Section */}
        <div className="md:w-1/2 flex flex-col items-center px-4">

          {/* Main Image */}
          <img
            src="images/home/banner.gif"
            alt="Delicious food"
            className='rounded-2xl w-full max-w-[480px] h-[280px] md:h-[320px] object-contain'
          />

          {/* Food Cards */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-[480px] mt-5'>

            {/* First Food Card */}
            <div className='flex items-center gap-3 p-3 rounded-2xl shadow-lg bg-white min-w-0'>

              <img
                src="images/home/category/img3.png"
                alt="Food item"
                className='rounded-xl w-16 h-16 object-cover shrink-0'
              />

              <div className='min-w-0'>
                <h5 className='font-bold text-base'>xyz meal</h5>

                <div className="rating rating-sm">
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
                </div>

                <p className='text-red font-bold'>$79.00</p>
              </div>

            </div>

            {/* Second Food Card */}
            <div className='flex items-center gap-3 p-3 rounded-2xl shadow-lg bg-white min-w-0'>

              <img
                src="images/home/category/img2.png"
                alt="Food item"
                className='rounded-xl w-16 h-16 object-cover shrink-0'
              />

              <div className='min-w-0'>
                <h5 className='font-bold text-base'>xyz meal</h5>

                <div className="rating rating-sm">
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
                </div>

                <p className='text-red font-bold'>$79.00</p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
    {/* shop section */}
    <div className="section container my-5 mx-auto">
          {/* Buttons for filtering */}
      <div className='flex flex-row gap-10 items-center justify-center'>
          
              {categories.map((category) => (
                <button
                    key={category}
                    onClick={() =>
                        category === "all"
                            ? showAll()
                            : filteredItems(category)
                    }
                    className={`px-5 py-2 rounded-full ${
                        selectedCategory === category
                            ? "bg-red text-white font-bold"
                            : "bg-gray-200 font-bold"
                    }`}
                >
                    {category === "all" ? "All" : category}
                </button>
            ))} 
        {/* Filtering Option */}  
           <div className='flex flex-col gap-2 items-end'>    
            <div className='text-red text-lg font-bold'>

              <FaFilter className=""/>
            </div>
            {/* select */}
             <select name="sort" id="sort" onChange={(e)=>handleSortChange(e.target.value)} value={sortOption} className='border-solid-black'>
              <option value="default">default</option>
              <option value="A-Z">A-Z</option>
              <option value="Z-A">Z-A</option>
              <option value="Low to High">Low to High</option>
              <option value="High to Low">High to Low</option>
             </select>
            </div>
       
      </div>
        
        {/* Products Card */}
        <div className='grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 my-5'>{
                currItems.map((item)=>(
                   <Cards key={item._id} item={item}></Cards>
                ))
            }
        </div>
    </div>
    {/* pagination design */}
    <div className='flex flex-row justify-center'>
      {
        Array.from({length:Math.ceil(filteredItem.length/itemsPerPage)}).map((_,index)=>(
          <button className={`mx-2 py-1 px-2 font-bold text-lg text-red rounded-full ${currentPage===index+1 ? "bg-yellow" :"bg-gray-200"} `} key={index+1} onClick={()=>paginate(index+1)}>
            {index+1}
          </button>
        ))
      }
    </div>
    </div>
  )

}

export default Menu
