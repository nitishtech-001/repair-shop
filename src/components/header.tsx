
import NavButton from "@/components/NavButton"
import { HomeIcon, File, UserRound } from "lucide-react"
import { ModeToggle } from "@/components/ui/ theme-toggle"

export default function Header() {
  return (
    
    // make the header backgroun primary , and animate-slide when reload, 
    <header className="flex justify-between items-center  animate-slide p-3 h-16 sticky z-10 border-b-2 ">
      {/* Left side navigation */}
      <div className="flex justify-between">
        <NavButton icon={HomeIcon} label="Home" href="/home" />
        <h1 className="font-semibold text-xl">
          <span className="text-blue-400">Computer </span>
          <span className="text-green-400">Repair shop</span>
        </h1>
      </div>
      {/* Right side naviation */}
      <div>
        <NavButton icon={File}  label="Ticket" href="/ticket" />
        <NavButton icon={UserRound} label="Customers" href="/customer" />
        <ModeToggle />
      </div>
    </header>
  )
}
