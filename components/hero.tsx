import React from "react";
import { Button} from "@/components/ui/button"
export default function Hero(){
return(
     <main id="home" className="hero">
    <div className="intro">
      <h1>Hello.<br></br>I am<span>Seva Justine</span>Web Developer</h1>
      <Button variant="outline" className="text-sm" >Contact Us</Button>
    </div>
    <div className="profile-pic">
      <img src="Tine.png" alt="Seva Justine Portrait" />
    </div>
  </main>

)
};