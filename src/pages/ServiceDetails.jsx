import React from 'react'
import { useParams } from 'react-router-dom'

const ServiceDetails = () => {
    const SERVICES = [
        {id:1, nom:"Chambree de sommeil", description:"Dormez sans soucis"},
        {id:2, nom:"Restaurant", description:"Mangez sans soucis"},
        {id:3, nom:"Sport", description:"jouez sans soucis"},
    ];
    const {id} = useParams();
    
        const serviceTrouve = SERVICES.find(service => service.id == id)
    
    
    
  return (
    <div>
        <h1>{id}</h1>
        <h2>{serviceTrouve.nom}</h2>
        <h2>{serviceTrouve.description }</h2>

    </div>
  )
}


export default ServiceDetails