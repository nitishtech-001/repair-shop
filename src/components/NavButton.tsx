import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import Link from "next/link"

type props = {
    icon: LucideIcon,
    label: string,
    href?: string,
}

export default function NavButton({ icon: Icon, label, href }: props) {
    return (
        <Button 
            variant="ghost"
            aria-label={label}
            title={label}
            size="icon"
            nativeButton={!href}
            className="rounded-full"
            render={href? <Link href={href} />: undefined}
        >
            <Icon /> 
        </Button>
    )
}
