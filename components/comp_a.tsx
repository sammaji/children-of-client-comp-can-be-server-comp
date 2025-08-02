"use client"

// this is a client component
export function CompA({ children }: { children: React.ReactNode }) {
    console.log("Hello from CompA");
    return <div>
        Comp A:
        {children}
    </div>
}
