import React,{useState,useEffect,useCallback} from "react";
import ReactDom from "react-dom/client";


function App()
{
    const [password,setPassword]=useState("");
    const [length,setLength]=useState(4);
    const [number,setNumber]=useState(false);
    const [Characters,setCharacters]=useState(false);

    // even though this function is not being used when the setPassword is called but its loading so we have 
    // to prevent it


    const geneartePassword=useCallback(()=>{
        let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

        let pass="";

        if(number)
        {
            str+="0123456789"
        }

        if(Characters)
        {
            str+="/{}[]!@#$%^&*()-_=+.?";
        }

        for(let i=0;i<length;i++)
        {
            pass+=str[Math.floor(Math.random()*str.length)];
        }

        return pass;
    },[length,Characters,number]);

    // this is running infinite number of times we have to control it

    useEffect(()=>{
        setPassword(geneartePassword());
    },[length,Characters,number])

    return(
        <>
            <div className="generator">
                <h1>{password}</h1>
                
                <div className="about">
                <input type="range" min="4" max="20" value={length} onChange={(e)=>setLength(e.target.value)}></input>
                <label>Length({length})</label>

                <input type="checkbox" defaultChecked={number} onChange={()=>setNumber(!number)}></input>
                <label>Number</label>

                <input type="checkbox" defaultChecked={Characters} onChange={()=>setCharacters(!Characters)}></input>
                <label>Special Characters</label>
                </div>
            </div>
        </>
    )
}


const root=ReactDom.createRoot(document.getElementById('root'));
root.render(<App/>);