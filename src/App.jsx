/*import Formation from "./components/Formation"

function App(){
  return(
    <div>
      
      <Formation nom="HTML" prix={5000} />
      <Formation nom="CSS" prix={7000} />
      <Formation nom="JAVASCRIPT" prix={10000} />
      
    </div>
  )
}

export default  App*/

/*function App(){

  return(
    <div>
      <h1>Bienvenu sur DigiKina</h1>
      <button onClick={()=>alert('Bienvenu sur digikina')}> bouton</button>
    </div>
  )
}

export default App*/

/*function App() {

  function recupererNom(event) {
    console.log(event.target.value)
  }

  return (
    <div>
      <h1>Bienvenue sur Digikina</h1>

      <input
        type="text"
        placeholder="Entrez votre nom"
        onChange={recupererNom}
      />
    </div>
  )
}

export default App*/

/*import { useState } from 'react'

function App() {

  const [menu, setMenu] = useState(false)

  return (
    <div>

      <button onClick={()=>setMenu(!menu)}>bouton</button>

      {menu &&(
          <nav>
            <a href="http://">accueil</a>
            <a href="http://">contact</a>
            <a href="http://">service</a>
          </nav>
      )}
    </div>
  )
}

export default App*/

/*import { useState } from 'react'

function App() {
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')

  function envoyerFormulaire(event) {
    event.preventDefault()//empeche la page de recharger

    alert(`Nom : ${nom}\nEmail : ${email}`)
  }

  return (
    <div>
      <h1>Inscription sur Digikina</h1>

      <form onSubmit={envoyerFormulaire}>

        <div>
          <label>Nom :</label>
          <input
            type="text"
            value={nom}
            onChange={(event) => setNom(event.target.value)}
          />
        </div>

        <div>
          <label>Email :</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <button type="submit">
          S'inscrire
        </button>

      </form>
    </div>
  )
}

export default App*/

/*import { useState } from "react"

function App(){
  const[connect,setConnect]=useState(false)

  let message

  if(connect===true){
    message=<h2>Bienvenu sur DigiKina</h2>
  }else{
    message=<h2>veuillez vous connecter</h2>
  }

  return(
    <div>
      <h1>DigiKina</h1>
      {message}

      <button onClick={()=>setConnect(!connect)}>changer de statut</button>
    </div>
  )
}

export default App*/

/*function App(){
  const role="administrateur"
  let message

  if(role==="membre"){
    message=<h2>Bienvenu dans votre formation</h2>
  }else if(role==="administrateur"){
    message=<h2>Bienvenu adimin</h2>
  }else{
    message=<h2>Bienvenu visiteur!</h2>
  }

  return(
    <div>
      <h1>DigiKina</h1>
      {message}
    </div>
  )
}

export default App*/

/*import { useState } from 'react'

function App() {
  const [connecte, setConnecte] = useState(true)

  if (!connecte) {
    return (
      <div>
        <h1>Digikina</h1>
        <p>Veuillez vous connecter pour accéder à votre espace.</p>
        <button onClick={() => setConnecte(true)}>
          Se connecter
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1>Digikina</h1>
      <h2>Bienvenue dans votre espace membre !</h2>
      <button onClick={() => setConnecte(false)}>
        Se déconnecter
      </button>
    </div>
  )
}

export default App*/

/*function App(){
  const formations = [
  { id: 1, nom: 'Word', prix: 5000 },
  { id: 2, nom: 'Excel', prix: 7000 },
  { id: 3, nom: 'PowerPoint', prix: 6000 },
  { id: 4, nom: 'Photoshop', prix: 8000 }
]
  /*return(
    <div>
      <h1>Nos formations sont:</h1>
     {formations.map((formation) => {
    return (
    <div key={formation.id}>
      <h2>{formation.nom}</h2>
      <p>Prix : {formation.prix} FCFA</p>
    </div>
  )
})}
    </div>
  )*/
 /*return(
 <div>
  {formations.map(({ id, nom, prix }) => (
  <div key={id}>
    <h2>{nom}</h2>
    <p>{prix} FCFA</p>
  </div>
  ))}
 </div>
 )}*/
/*import Formation from './components/Formation'

function App() {
  const formations = [
    { id: 1, nom: 'Word', prix: 5000 },
    { id: 2, nom: 'Excel', prix: 7000 },
    { id: 3, nom: 'PowerPoint', prix: 6000 },
    { id: 4, nom: 'Photoshop', prix: 8000 }
  ]

  return (
    <div>
      <h1>Formations à 6000 FCFA maximum</h1>

      {formations
        .filter((formation) => formation.prix <= 6000)
        .map((formation) => (
          <Formation
            key={formation.id}
            nom={formation.nom}
            prix={formation.prix}
          />
        ))}
    </div>
  )
}

export default App*/

/*import { useState } from 'react'
import Formation from './components/Formation'

function App() {
  const [recherche, setRecherche] = useState('')

  const formations = [
    { id: 1, nom: 'Word', prix: 5000 },
    { id: 2, nom: 'Excel', prix: 7000 },
    { id: 3, nom: 'PowerPoint', prix: 6000 },
    { id: 4, nom: 'Photoshop', prix: 8000 }
  ]

  const formationsFiltrees = formations.filter((formation) =>
    formation.nom.toLowerCase().includes(recherche.toLowerCase())
  )

  return (
    <div>
      <h1>Nos formations Digikina</h1>

      <input
        type="text"
        placeholder="Rechercher une formation..."
        value={recherche}
        onChange={(event) => setRecherche(event.target.value)}
      />

      {formationsFiltrees.map((formation) => (
        <Formation
          key={formation.id}
          nom={formation.nom}
          prix={formation.prix}
        />
      ))}
    </div>
  )
}

export default App*/

// utilisation de useEffect: exécute une action lorsqu'un rendu est fait
/*import { useState,useEffect } from "react";
 function App(){

  const[compteur,setCompteur]=useState(0)

  useEffect(()=>{
    console.log('le composant a été rendu')
  },[])

  return(
    <div>
      <h1> Compteur : {compteur}</h1>

      <button onClick={()=>setCompteur(compteur+1)}>Augmenter</button>
    </div>
  )
 }

 export default App */

 //fonctionnalité de nettoyage avec useEffect permet d'arrêter l'exécution répétée  lorsque le composant n'est plus utilisé.
 /*useEffect(() => {
  const intervalle = setInterval(() => {
    console.log('Bonjour Digikina')
  }, 2000) // affiche bjr digikina tous les 2s

  return () => {
    clearInterval(intervalle)
  }
}, [])*/

// lancer une requete API avec useEffect
/*import { useState, useEffect } from 'react'

function App() {
  const [formations, setFormations] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((reponse) => reponse.json())
      .then((donnees) => {
        setFormations(donnees)
      })
  }, [])

  return (
    <div>
      <h1>Nos formations Digikina</h1>

      {formations.map((formation) => (
        <p key={formation.id}>{formation.name}</p>
      ))}
    </div>
  )
}

export default App */
// gestions des erreurs et traitement avec useEffect
import { useState,useEffect } from "react";

function App(){
  useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then((reponse) => {
      if (!reponse.ok) {
        throw new Error('Erreur lors de la récupération')
      }

      return reponse.json()
    })
    .then((donnees) => {
      setFormations(donnees)
    })
    .catch((erreur) => {
      setErreur(erreur.message)
    })
    .finally(() => {
      setChargement(false)
    })
}, [])

if (chargement) {
  return <p>Chargement en cours...</p>
}

if (erreur) {
  return <p>{erreur}</p>
}

return (
  <div>
    <h1>Nos formations</h1>

    {formations.map((formation) => (
      <p key={formation.id}>{formation.name}</p>
    ))}
  </div>
)

}