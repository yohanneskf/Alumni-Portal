"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setLazyProp } from "next/dist/server/api-utils";
import { validateCredential } from "@/lib/storage";

function CardDemo() {
  const route = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setErorr] = useState("");

  const HandleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErorr("");

    const user = validateCredential(email, password);
    if (user) {
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userEmail", email);

      if (user.role === "admin") {
        route.push("/admin/dashboard");
      } else if (user.role === "hr") {
        route.push("/hr/dashboard");
      } else if (user.role === "alumni") {
        route.push("/alumni/dashboard");
      }
    } else {
      setErorr("Invalid email or password");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700 text-white">
        <form onSubmit={HandleLogin}>
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Enter your credentials to access the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email" className="opacity-50">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password" className="opacity-50">
                    Password
                  </Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
                />
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={loading}
                >
                  {loading ? "Logging in ..." : "Login"}
                </Button>
                <div
                  className="text-center text-white opacity-50 hover:border-b-2 hover:cursor-pointer"
                  onClick={() => route.push("/")}
                >
                  Back to Home
                </div>
              </div>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}
export default CardDemo;
