import axios from "axios";
import { createContext, useEffect, useState } from "react";


export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const url="http://localhost:4000";
const [token,setToken]=useState("");
const [prod_list,setProdList]=useState([])

useEffect(()=>{
  
  async function loadData(){
    await fetchProductList();
    if (localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
    }
    
}
loadData();
},[])

const fetchProductList=async()=>{
  const response=await axios.get(url+"/api/product/list");
  setProdList(response.data.data)
}
  const contextValue = {
    prod_list,
    url,token,setToken
  };


  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
