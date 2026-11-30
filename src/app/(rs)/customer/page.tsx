"use client"

export default function customers() {
    const handleOnClick = ()=>{
        console.log("Clicked on the button")
    }
    return (
        <div>
            <button onClick={handleOnClick}>This is demo button</button>
        </div>
    )
}
