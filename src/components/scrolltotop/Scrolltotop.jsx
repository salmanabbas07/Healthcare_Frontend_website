import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function Scrolltotop() {

    let {pathname} = useLocation();

    useEffect(()=>{
        // Instant scroll on route navigation prevents Bootstrap smooth-scroll from leaving the destination route mid-scroll
        // Original smooth behavior preserved for reference:
        // window.scrollTo({ top:0, left:0, behavior:"smooth" });
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    },[pathname]);

    return null;
 
}
