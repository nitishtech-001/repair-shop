import { ReactNode } from "react";
import Header from "@/components/header"
export default function RSLayout({ children }: { children: ReactNode }) {

  return (
    <div className="mx-auto w-full max-w-7xl">

      <div className="animate-slide">
        <Header />
      </div>
      <div className="px-4 py-2">
        {children}
      </div>
    </div>
  )
}
