import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import bgImage from "../assets/background_image.jpg"

export default function Background() {


  return (
<div
      // style={{
      //   position: "fixed",
      //   top: 0,
      //   left: 0,
      //   width: "100%",
      //   height: "100%",
      //   backgroundImage: `url(${bgImage})`,
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      //   backgroundRepeat: "no-repeat",
      //   zIndex: -1
      // }}

      // accepted style
      // style={{
      //   position: "fixed",
      //   top: 0,
      //   left: 0,
      //   width: "100%",
      //   height: "100%",
      //   backgroundImage: `url(${bgImage})`,
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      //   backgroundRepeat: "no-repeat",
      //   filter: "brightness(0.6) blur(0px)",
      //   zIndex: -1
      // }}


      // drift background

      style={{
        position: "fixed",
        top: "-5%",
        left: "-5%",
        width: "110%",
        height: "110%",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "brightness(0.5) blur(0px)",
        zIndex: -1,
        animation: "drift 25s ease-in-out infinite"
      }}

    >


      
    </div>

    

  )
}