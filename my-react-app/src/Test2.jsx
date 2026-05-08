import { useState, useEffect } from "react";
import { useRef } from "react";

function Test2(){

    // const [count, setCount] = useState(0)
    const ref = useRef(0)
    const [color, setColor] = useState("green")

    useEffect(() => {
        console.log("COMponent rerendered")
        //document.title = `Count: ${count} ${color}`
    }, )//[count, color])
    

    function addCount(){
        ref.current++
        console.log(ref.current)
        //setCount(c => c + 1)
    }

    function subtractCount(){
        //setCount(c => c - 1)
    }

    function changeColor(){
        setColor(c => c === "green" ? "red" : "green")
    }


    const [width, setWidth] = useState(window.innerWidth)
    const [height,  setHeight] = useState(window.innerHeight)


    function handleResize(){
        setWidth(window.innerWidth)
        setHeight(window.innerHeight)
    }

    useEffect(() => {
        window.addEventListener("resize", handleResize)
        console.log("EVENT LISTENER ADDED")

        return () => {
            window.removeEventListener("resize", handleResize)
            console.log("EVENT LISTENER REMOVED")

        }
    }, [])

    useEffect(() => {
        document.title = `Width: ${width}px Height: ${height}`
    }, [width, height])

    return(<>
        <p style={{color: color}}>Count: 1{}</p>
        <button onClick={addCount}>Add</button>
        <button onClick={subtractCount}>Subtract</button><br/>
        <button onClick={changeColor}>Change color</button>

        <p>Window Width: {width}px</p>
        <p>Window Height: {height}px</p>

    </>)
}

export default Test2