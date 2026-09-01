import React, { useState, useEffect } from 'react';
import './UserManagement.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../../assets/assets';

const UserManagement = ({ url }) => {
  // State for Add Product
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    description: "",
    category: "BioChemistry"
  });

  // State for Complete List
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  // State for Orders
  const [appointments, setAppointments] = useState([]);

  // Handlers for Add Product
  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("image", image);

    const response = await axios.post(`${url}/api/product/add`, formData);
    if (response.data.success) {
      setData({ name: "", description: "", category: "BioChemistry" });
      setImage(false);
      toast.success(response.data.message);
      fetchProducts(); // Fetch products to update the list
    } else {
      toast.error(response.data.message);
    }
  };

  // Handlers for Complete List
  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${url}/api/product/complete`);
      if (response.data.success) {
        setProducts(response.data.data);
      } else {
        toast.error("Error fetching products");
      }
    } catch (error) {
      toast.error("Error fetching products");
    }
  };

  const toggleProduct = async (productId) => {
    try {
      const response = await axios.put(`${url}/api/product/toggle`, { id: productId });
      if (response.data.success) {
        await fetchProducts();
        toast.success(response.data.message);
      } else {
        toast.error("Error toggling product");
      }
    } catch (error) {
      toast.error("Error toggling product");
    }
  };

  const editProduct = async (product) => {
    try {
      const formData = new FormData();
      formData.append('id', product._id);
      formData.append('name', product.name);
      formData.append('description', product.description);
      formData.append('category', product.category);
      if (product.image instanceof File) {
        formData.append('image', product.image);
      }

      const response = await axios.put(`${url}/api/product/edit`, formData);
      if (response.data.success) {
        await fetchProducts();
        toast.success(response.data.message);
      } else {
        toast.error("Error editing product");
      }
      setEditingProduct(null);
    } catch (error) {
      toast.error("Error editing product");
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct({ ...editingProduct, [name]: value });
  };

  const handleImageChange = (e) => {
    setEditingProduct({ ...editingProduct, image: e.target.files[0] });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handlers for Orders
  const fetchAllAppointments = async () => {
    try {
      const response = await axios.get(`${url}/api/appointment/appointments`);
      if (response.data.success) {
        setAppointments(response.data.appointments);
      } else {
        toast.error("Error fetching appointments");
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
      toast.error("Error fetching appointments");
    }
  };

  const removeAppointment = async (id) => {
    try {
      const response = await axios.delete(`${url}/api/appointment/appointments/${id}`);
      if (response.data.success) {
        setAppointments((prevAppointments) =>
          prevAppointments.filter((appointment) => appointment._id !== id)
        );
        toast.success("Appointment removed successfully");
      } else {
        toast.error("Error removing appointment");
      }
    } catch (error) {
      console.error("Error removing appointment:", error);
      toast.error("Error removing appointment");
    }
  };

  useEffect(() => {
    fetchAllAppointments();
  }, []);

  return (
    <div className='product-management'>
      <div className='add-product-section'>
        <h1>Add Product</h1>
        <form className='flex-col' onSubmit={onSubmitHandler}>
          <div className="add-img-upload flex-col">
            <p>Upload Image</p>
            <label htmlFor='image'>
              <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="upload_Area" />
            </label>
            <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' hidden required />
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
            <select onChange={onChangeHandler} name='category' value={data.category}>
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

      <div className='complete-list'>
        <h2>Complete Product List</h2>
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Description</b>
          <b>Status</b>
          <b>Actions</b>
        </div>
        {products.map((item, index) => (
          <div key={index} className='list-table-format'>
            {editingProduct && editingProduct._id === item._id ? (
              <>
                <input type="file" onChange={handleImageChange} />
                <input
                  type="text"
                  name="name"
                  value={editingProduct.name}
                  onChange={handleEditChange}
                />
                <input
                  type="text"
                  name="category"
                  value={editingProduct.category}
                  onChange={handleEditChange}
                />
                <input
                  type="text"
                  name="description"
                  value={editingProduct.description}
                  onChange={handleEditChange}
                />
                <button onClick={() => editProduct(editingProduct)}>Save</button>
                <button onClick={() => setEditingProduct(null)}>Cancel</button>
              </>
            ) : (
              <>
                <img src={`${url}/images/` + item.image} alt="" />
                <p>{item.name}</p>
                <p>{item.category}</p>
                <p>{item.description}</p>
                <p>{item.enabled ? 'On' : 'Off'}</p>
                <div>
                  <button onClick={() => setEditingProduct(item)}>Edit</button>
                  <button onClick={() => toggleProduct(item._id)}>
                    {item.enabled ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className='appointment-section'>
        <h3>Appointments</h3>
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div key={appointment._id} className='appointment-item'>
              <img src={assets.appoint_icon} alt="appointment_icon" />
              <div>
                <p className='appointment-item-name'>{appointment.name}</p>
                <p className='appointment-item-occupation'>{appointment.occupation}</p>
                <p className='appointment-item-mobile'>{appointment.mobile}</p>
                <p className='appointment-item-product'>{appointment.productInterest}</p>
                <p className='appointment-item-date'>{appointment.appointmentDate}</p>
                <p className='appointment-item-time'>{appointment.appointmentTime}</p>
                <button onClick={() => removeAppointment(appointment._id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
