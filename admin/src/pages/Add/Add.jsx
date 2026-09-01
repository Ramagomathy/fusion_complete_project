import React from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import { useState } from 'react'
import axios from "axios"
import { toast } from 'react-toastify'


const Add = ({url}) => {

const[image,setImage]=useState(false);
const[data,setData]=useState({
    name:"",
    description:"",
    category:"BioChemistry"
})
const onChangeHandler=(event)=>{
    const name=event.target.name;
    const value=event.target.value;
    setData(data=>({...data,[name]:value}))
}
const onSubmitHandler=async(event)=>{
    event.preventDefault();//prevent reload
    const formData=new FormData();
    formData.append("name",data.name)
    formData.append("description",data.description)
    formData.append("category",data.category)
    formData.append("image",image)
    const response =await axios.post(`${url}/api/product/add`,formData)//this is an api endpoint
    if(response.data.success){
       setData( {
            name:"",
            description:"",
            category:"BioChemistry"
        } )
        setImage(false)
        toast.success(response.data.message)
    }
    else{
        toast.error(response.data.message)
    }
}

    return (
        <div className='add'>
            <form className='flex-col'onSubmit={onSubmitHandler}>
                <div className="add-img-upload flex-col">
                    <p>Upload Image</p>
                    <label htmlFor='image'>
                        <img src={image?URL.createObjectURL(image):assets.upload_area} alt="upload_Area" />
                    </label>
                    <input onChange={(e)=>setImage(e.target.files[0])} type="file" id='image' hidden required />
                </div>
                <div className="add-product-name flex-col">
                    <p>Product Name</p>
                    <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Type Here' />
                </div>
                <div className="add-product-description flex-col">
                    <p>Product description</p>
                    <textarea onChange={onChangeHandler} value={data.description} name='description' rows="6" placeholder='Write Content Here' required></textarea>
                </div>
                <div className="add-category flex-col">
                    <p>Product Category</p>
                    <select onChange={onChangeHandler} name='category'>
                        <option value="BioChemistry">BioChemistry </option>
                        <option value="Chemistry_System">Chemistry System</option>
                        <option value="Coagulation">Coagulation </option>
                        <option value="Critical_Care">Critical Care </option>
                        <option value="Drugs and Speciality">Drugs and Speciality </option>
                        <option value="Electrophoresis">Electrophoresis</option>
                        <option value="ESR Analyser"> ESR Analyser </option>
                        <option value="HBAJc Analyser">HBAJc Analyser</option>
                        <option value="Hematology">Hematology</option>
                        <option value="Histopathology">Histopathology </option>
                        <option value="Immunology">Immunology </option>
                        <option value="Microbiology">Microbiology </option>
                        <option value="Others"> Others </option>
                        <option value="Point of Care"> Point of Care</option>
                        <option value="Prenatal and Newborn">Prenatal and Newborn</option>
                        <option value="Protein Analyser">Protein Analyser </option>
                        <option value="Urine Analyser">Urine Analyser</option>
                    </select>
                </div>
                <button type='submit' className='add-btn'>ADD</button>
            </form>
        </div>
    )
}

export default Add
