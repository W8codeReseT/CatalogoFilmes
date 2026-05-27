import { useState } from "react";



const MovieForm = ({handleSubmit}) => {
    
    const[tittle, setTitle] = useState("");
    const[category, setCategory] = useState("");
    const[year, setYear] = useState("");
    const[rayting, setRayting] = useState("");
    const[image, setImage] = useState("");
    const[description, setDescription] = useState("");
 
    const submitForm= (e)=>{
        e.preventDefault();

        const movie={
            
            tittle,
            category,
            year,
            rayting,
            description,
            image,
    };
    handleSubmit(movie)
    }; 
   
    return (
    <div>
        <form onSubmit={submitForm}>
            <h2>Cadastro de filme </h2>
            <label>
                <span>
                    Titulo
                </span>
                <input type="text" value={title || ""} onChange={(e)=>setTitle(e.target.value)}/>
            </label>
        </form>
    </div>
  )
}

export default MovieForm