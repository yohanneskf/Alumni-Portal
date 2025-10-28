"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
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

function CardDemo() {
  const route = useRouter();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [loading, setLoading] = useState();
  const [erorr, setErorr] = useState();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700 text-white">
        <CardHeader>
          <CardTitle>Register</CardTitle>
          <CardDescription>Create your alumni account</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email" className="opacity-50">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="yohannes"
                  required
                  className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="opacity-50">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="opacity-50">
                  ID Number
                </Label>
                <Input
                  id="email"
                  placeholder="UGR/31426/15"
                  required
                  className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="opacity-50">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="opacity-50">
                  Confirm password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  required
                  className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            Login
          </Button>
          <div
            className="text-center text-white opacity-50 hover:border-b-2 hover:cursor-pointer"
            onClick={() => route.push("/")}
          >
            Back to Home
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
export default CardDemo;
