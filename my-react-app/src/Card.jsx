
function Card(props){

    return(
            <div className="card">
            <img className="card-image" src={props.imgLink} alt={props.alt}></img>
            <h2 className="card-title">{props.name}</h2>
            <p className="card-desc">{props.desc}</p>
            <p className={"card-status " + props.isAlive}>Status: {props.isAlive ? "Alive" :  "Dead"}</p>
            </div>
        );

}


export default Card