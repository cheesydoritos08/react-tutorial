import { useState, useEffect, useRef } from "react"

function Stopwatch(){

    const [isRunning, setIsRunning] = useState(false)
    const [elaspedTime, setElapsedTime] = useState(0)
    const intervalIdRef = useRef(null)
    const startTimeRef = useRef(0)

    useEffect(() => {

        if (isRunning){
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current)
            }, 10)
        }

        return () => {
            clearInterval(intervalIdRef.current)
        }

    }, [isRunning])

    function start(){
        setIsRunning(true)
        startTimeRef.current = Date.now() - elaspedTime

    }

    function stop(){
        setIsRunning(false)
    }

    function reset(){
        setElapsedTime(0)
        setIsRunning(false)

    }

    function formatTime(){
        
        let hours = String(Math.floor(elaspedTime / (1000 * 60 * 60))).padStart(2, 0)
        let minutes =  String(Math.floor(elaspedTime / (1000 * 60) % 60))
        let seconds =  String(Math.floor(elaspedTime / (1000) % 60)).padStart(2, 0)
        let milliseconds =  String(Math.floor((elaspedTime % 1000) / 10)).padStart(2, 0)


        return `${hours}:${minutes}:${seconds}:${milliseconds}`

    }

    return(
    <>
        <div>
            <div>{formatTime()}</div>
            <div>
                <button onClick={start}>Start</button>
                <button onClick={reset}>Reset</button>
                <button onClick={stop}>Stop</button>
            </div>
        </div>
    </>)

}

export default Stopwatch