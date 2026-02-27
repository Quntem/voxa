"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KeyRoundIcon } from "lucide-react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter()
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    return <>{error && <div className="text-red-500">{error}</div>}<div className="flex flex-col gap-2">
        <div className="text-xl">Log In</div>
        <Input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button className="w-full" onClick={() => authClient.signIn.email({
            email: username,
            password: password
        }).then((res) => {
            if (res.error) {
                setError(res.error.message)
            } else {
                router.push("/client")
            }
        })}><KeyRoundIcon />Log In</Button>
    </div></>
}