import { useEffect, useState } from "react"
import { Country } from "./country";

export const Countrys = ()=>{


const [countries, setCountries] = useState([]);

const [search , setSearch] = useState("")

const handleSearch = (input) =>{
const value = input.target.value;
setSearch(value)
}

    useEffect(()=>{
       const loadData = async () =>{
        const res = await fetch("/countrys.json");
        const data = await res.json()
       
      const filtered = data.countries.filter((country) =>
  country.name.toLowerCase().includes(search.toLowerCase())
);
        setCountries(filtered)
        
       }
       
loadData()
    }, [search])

    return(
        <>
    <div className="flex justify-between pt-8">
           <div>
             <h2 className="text-start font-bold text-2xl">this is country</h2>
           </div>
        <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input onChange={handleSearch} value={search} type="search" required placeholder="Search" />
</label>
    </div>

<div>
    
</div>
       <div className="grid grid-cols-4 gap-4 mt-8 ">
         {
            countries.map((country , i )=>{
               return <Country country={country} key={i}></Country>
            })
        }
       </div>
        </>
    )

}