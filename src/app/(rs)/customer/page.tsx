"use client"
import { RegisterLink, LoginLink } from "@kinde-oss/kinde-auth-nextjs"
export default function customers() {
    const handleOnClick = ()=>{
        console.log("Clicked on the button")
    }
    return (
        <div>
            <button onClick={handleOnClick}>This is demo button</button>
            <br />
            <LoginLink className="border-2 rounded-lg p-2 m-5 mt-2">Login</LoginLink>
            <RegisterLink className="border-2 rounded-lg p-2 m-5 mt-2">Register</RegisterLink>
        </div>
    )
}
