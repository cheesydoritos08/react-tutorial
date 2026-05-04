import {useState} from "react";

function Button(){
    
    const [name, setName] = useState("")
    const [payment, setPayment] = useState("")
    const [shipping, setShipping] = useState("v")

    function handleNameChange(event){
        setName(event.target.value)
    }

    function handlePaymentChange(event){
        setPayment(event.target.value)
    }

    function handleShippingChange(event){
        setShipping(event.target.value)
    }
    return(
        <div>
            <input value={name} onChange={handleNameChange}></input>
            <p>Name: {name}</p>

            <select onChange={handlePaymentChange}>
                <option value = "">Select an option</option>
                <option value = "Visa">Visa</option>
                <option value = "Mastercard">Mastercard</option>
                <option value = "Giftcard">Giftcard</option>
            </select>

            <p>Payment: {payment}</p>

            <label>
                <input type="radio" value="Pick up" checked={shipping === "Pick up"} onChange={handleShippingChange}/>
                Pick up
            </label><br/>
            <label>
                <input type="radio" value="Delivery" checked={shipping === "Delivery"} onChange={handleShippingChange}/>
                Delivery
            </label>
            <p>Shipping: {shipping}</p>
        </div>
    );
}

export default Button