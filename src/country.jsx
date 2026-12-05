export const Country = (props)=>{

   const {name , code , capital, region , population , currency , flag} = props.country
  
return (
    <>
    
    <div className="card bg-base-100  shadow-sm">
  <figure>
    <img
      src={flag} className="h-50"
      alt="Shoes" />
  </figure>
  <div className=" p-2 text-start">
    <h2>{name}</h2>
    <div className="grid grid-cols-3 gap-2 justify-center">
        <div className="p-2">
            <h3  className="text-sm font-semibold">Capital</h3>
            <h4 className="text-black font-semibold">{capital}</h4>
        </div>
        <div className="p-2">
             <h3 className="text-sm font-semibold">Region</h3>
            <h4 className="text-black font-semibold">{region}</h4>
        </div>
        <div className="p-2">
             <h3 className="text-sm font-semibold">Population</h3>
            <h4 className="text-black font-semibold">{population}</h4>
        </div>
    </div>
    
  </div>
</div>
    </>
)
}