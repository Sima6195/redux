import React, { useActionState, useContext } from "react";
import App  from "../store/AppContext";
import { INCREASE_COUNT,DECREASE_COUNT,RESET } from '../store/actions';
import AppContext from "../store/AppContext";



function Button(){

    // We call the massager
    const{ dispatch} = useContext(AppContext)

    return(

        <div>
            <button onClick={()=>dispatch({type: INCREASE_COUNT})} >UP</button>
            <button onClick={()=> dispatch({type: DECREASE_COUNT})}>DOWN</button>
            <button onClick={()=> dispatch({type:RESET})}>RESET</button>
        </div>
    )
}

export default Button