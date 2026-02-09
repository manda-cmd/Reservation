import React, {useEffect, useState} from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'  
import api from '../api/axios';
import './Services.css'

const Services = () => {
const [Services, setServices] = useState([])

    useEffect(() => {
        api.get('/services').then(response => {
        console.log(response)
        setServices(response.data)
        })
    }, [])
   
  return (
    <div className="services-container">
        <h1>Services</h1>
        <div className="services-list">
        {
            Services.map((service) =>
            {
               return  (<Link to={"/Services/" + service.id} key={service.id} className="service-item">
                     <div>
                    <p>{service.id}</p>
                    <p>{service.nom}</p>
                    <p>{service.description}</p>
                </div>
                 </Link> )
                
            })  
        }
        </div>
    </div>
  )
}

export default Services