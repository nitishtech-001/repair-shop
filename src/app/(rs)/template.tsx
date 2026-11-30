import {ReactNode} from "react" 

export default function RSTemplate({children}: {children: ReactNode}) {
  console.log("Template file is executed")
  return (
    <div className="animate-appear">
      {children}
    </div>
  )
}
