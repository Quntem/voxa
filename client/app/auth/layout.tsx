export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return <div className="flex flex-col flex-1 items-center justify-center h-screen w-screen fixed top-0 left-0 bg-[#fafafa]">
        <div className="flex flex-col items-center justify-center gap-4 bg-background p-4 rounded-lg border-1">
            {children}
        </div>
    </div>
}