//transmettre des infos du composant parent vers l'enfant 
/*function Formation(props){
    return(
        <div>
            <h2>{props.nom} : {props.prix} FCFA </h2>
        </div>
    )
}

export default Formation*/

//autre methode en utilisant la destructuration
function Formation({nom,prix}){
    return(
        <div>
            <h2>{nom} : {prix} FCFA</h2>
        </div>
    )
}

export default Formation