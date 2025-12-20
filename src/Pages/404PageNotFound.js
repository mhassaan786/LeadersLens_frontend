import { useEffect } from "react"
import "../CombinedCSS/customCss.css"

export default function PageNotFound (){
useEffect(()=>{
    document.body.style.overflow = "hidden"
}, [])
    return(
        <div id="Page404">
        </div>
    )
}