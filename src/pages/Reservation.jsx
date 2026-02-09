import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom' 
import './../App.css' 
import api from '../api/axios';

function Reservation() {
  const CHAMBRES = [
{id: 1, type: 'Piece simple', prix: 50000},
{id: 2, type: 'Chambre salon', prix: 80000},
{id: 3, type: 'Chambre salon', prix: 150000},
{id: 4,  type: 'suite', prix: 200000},

] 

const [nomComplet, setNomComplet] =useState('');
const [numero, setNumero] =useState('');
const [numeroCNI, setNumeroCNI] =useState('');
const [duree, setDuree] =useState(0);
const [chambreId, setChambreId] =useState('');
const[reservations, setReservations] =useState([]);

    useEffect(() => {
        api.get('/reservations').then(response => {
        console.log(response)
        setReservations(response.data)
        })
    }, [])

function ajouter({nomComplet, numero, numeroCNI, duree, chambreId}){
   let reservation = {
    id: Date.now(),
    date: Date.now(),
    nomComplet: nomComplet,
    numero: numero,
    numeroCNI: numeroCNI,
    duree: duree,
    statut: "En Attente",
    chambre: CHAMBRES.find(chambre => chambre.id == chambreId)

   }

   setReservations([reservation, ...reservations,])

}

 function changerStatut({id, nouveauStatut}){

    const reservationsMisAjour = reservations.map(
      reservation => reservation.id == id ? {...reservation, statut: nouveauStatut}:reservation
    );
setReservations(reservationsMisAjour);


 }



 function supprimerResrvation({id}){

    const reservationsFiltrees = reservations.filter(reservation => reservation. id != id);

    setReservations(reservationsFiltrees)

 }

return (
<>
   

<h2>Reservation</h2>
  <h3>Faites vos réservations en toute sécurité</h3>
<div className="App">
    
  

<div className="form-grid">
    <div>

   <label htmlFor="nom">Entrez le nom du client </label>
   <input type="text" id='nom' value={nomComplet}
   onChange={(event)=>setNomComplet(event.target.value)}/>
    </div>


    <div>

   <label htmlFor="numero">Entrez le numero de tel</label>
   <input type="number" id='numero' value={numero}
   onChange={(event)=>setNumero(event.target.value)}/>
    </div>

     <div>

  <label htmlFor="num_cni">Entrez le numero CNI</label>
   <input type="number" id='num_cni' value={numeroCNI}
   onChange={(event)=>setNumeroCNI(event.target.value)}/>
     </div>



  <div>
   <label htmlFor="duree">Entrez la durée de reserv</label>
   <input type="number" id='duree' value={duree}
   onChange={(event)=>setDuree(event.target.value)}/>
         </div>


  <div>

  </div>
<div>
   <label htmlFor="duree"> selectionnez la chambre </label>
   <select  id="duree" value={chambreId} onChange={(event)=>setChambreId(event.target.value)}>
    <option value="">---</option>
    {

     CHAMBRES.map((chambre)=> {
     return (<option value={chambre.id}> {chambre.type}
     </option> )
     })


    }



</select>

 </div>


 <div>

<button onClick={()=> {if  (nomComplet == "" || numero == 0 || numeroCNI == 0 || duree == 0 || chambreId == ""){
  alert('veiller entrer tous les champs');
  return;
  }
  api.post('/reservations',{
    id: Date.now().toString(),
    date: Date.now(),
    nomComplet: nomComplet,
    numero: numero,
    numeroCNI: numeroCNI,
    duree: duree,
    statut: "En Attente",
    chambre: CHAMBRES.find(chambre => chambre.id == chambreId)

   }).then (response =>{setReservations([...reservations, response.data])} )

  ajouter ({

  nomComplet: nomComplet, numero: numero, numeroCNI: numeroCNI,duree: duree, chambreId: chambreId
 });
        setChambreId('')
        setNomComplet('')
         setNumero('')
       setDuree(0)
          setNumeroCNI('')

 } } >
  Enregistrer
</button>

 </div>
</div>

<div className="reservations-list">
        {
          reservations.map ((reservation)=>{

          return (
            <div className="reservation">
              <h3>Historique de Reservation</h3>
              <p>Faites vos reservations Ici</p>
              <p>
                {reservation.statut}
              </p>
          <p>{reservation.nomComplet}  </p>
          <p>{reservation.chambre.type} </p>
          <p>{reservation.duree} </p>
          <p>{reservation.chambreI} </p>

          <div className='btn-bas'>
                  <button onClick={()=>{
                    api.patch('/reservations/' + reservation.id, {
                      statut: "Confirmée"
                    }).then (response => {
                     setReservations(reservations.map (res => res.id == reservation.id ? response.data : res));
                    });



                  // changerStatut({id: reservation.id, nouveauStatut: "confirmée"})


                  }}>Confirmer</button>

                  <button onClick={()=>{

                     api.patch('/reservations/' + reservation.id, {
                      statut: "Annulée"
                    }).then (response => {
                     setReservations(reservations.map (res => res.id == reservation.id ? response.data : res));
                    });


                    //  changerStatut ({id: reservation.id, nouveauStatut: "Annulée"})

                  }}> Annuler</button>


                  <button onClick={() => {
                            api.delete('/reservations/' + reservation.id).then(()=>{
                              setReservations(reservations =>reservations.filter(res => res.id !== reservation.id));
                            });
                   

                    // supprimerResrvation({id: reservation.id})
                  }}> supprimée
                  
                  </button>


          </div>

            </div>






          )


          })
          }
</div>

    </div>
    </>
  )
}

export default Reservation