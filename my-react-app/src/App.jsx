import Card from "./Card"
import List from "./List";
import Button from "./Button";
import ColorPicker from "./ColorPicker";
import Test from "./Test";
import Test2 from "./Test2";
import Stopwatch from "./Stopwatch";

import denjiPic from "./assets/denji!!!!.jpeg"
import akiPic from "./assets/aki!!!!.jpeg"
import powerPic from "./assets/power!!!!.jpeg"


function App() {
    const fruits = [{id: 1, name:"grape", calories: 45}, 
                    {id: 2, name:"peach", calories: 25},
                    {id: 3, name:"pomegranate", calories: 167}, 
                    {id: 4, name:"kiwi", calories: 92}, 
                    {id: 5, name:"pineapple", calories: 74}] 

    const vegetables = [{id: 6, name:"potato", calories: 71}, 
                    {id: 7, name:"cucumber", calories: 54},
                    {id: 8, name:"eggplant", calories: 178}, 
                    {id: 9, name:"corn", calories: 34}, 
                    {id: 10, name:"broccoli", calories: 64}] 
    return(
        <>
            <Stopwatch />
            <Test2/>
            <ColorPicker/>
            <Test/>

            {fruits.length > 0 ? <List items={fruits} category="Fruits"/> : null}
            {vegetables.length > 0 ? <List items={vegetables} category="Vegetables"/> : null}
            <Button />

            <div className="card-container">
                <Card name = "Denji Hayakawa" imgLink = {denjiPic} alt= "A picture of the character Denji Hayakawa from the manga Chainsaw Man" desc = "A sixteen year old boy who just wants to live a normal life with his dog, Pochita" isAlive = {true}/>
                <Card name = "Aki Hayakawa" imgLink = {akiPic} alt= "A picture of the character Aki Hayakawa from the manga Chainsaw Man" desc = "A Public Safety worker tasked with taking care of Denji and the troublesome Blood Fiend Power" isAlive = {false}/>
                <Card name = "Power Hayakawa" imgLink = {powerPic} alt= "A picture of the character Power Hayakawa from the manga Chainsaw Man" desc = "A devil who possesed the corpse of a girl found in the woods who now works for Public Safety. Is a chronic liar and a racist" isAlive = {true}/>
            </div>


        </>

    );
}

export default App
