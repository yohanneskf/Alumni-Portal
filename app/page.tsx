"use client";
import { useRouter } from "next/navigation";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const route = useRouter();
  return (
    <div className="">
      <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <div className="w-[500px]">
          <div className="text-white mt-4 mb-4 ">
            <div className="text-3xl font-bold text-center">Alumni Hub</div>
            <div className="opacity-50 text-center">
              University Alumni Management System
            </div>
          </div>
          <div className="space-y-4">
            <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors cursor-pointer">
              <CardHeader className="">
                <CardTitle className="text-white">Login</CardTitle>
                <CardDescription>Sign in to your account</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => route.push("/login")}
                >
                  Continue to Login
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700 hover:border-green-500 transition-colors cursor-pointer">
              <CardHeader className="">
                <CardTitle className="text-white">Register</CardTitle>
                <CardDescription>Create new alumni account</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full border-slate-600 text-white hover:bg-slate-700 bg-transparent"
                  onClick={() => route.push("/register")}
                >
                  Start Register
                </Button>
              </CardContent>
            </Card>
            <hr className="border-slate-600" />
            <h1 className="text-white text-center opacity-50">
              Demo Credentials
            </h1>
            <Card className="border-slate-600 bg-slate-800 text-white">
              <div className="flex pl-6 gap-2">
                <h1 className="font-bold opacity-90">Admin:</h1>
                <div className="opacity-50">
                  admin@university.edu / admin123
                </div>
              </div>
            </Card>
            <Card className="border-slate-600 bg-slate-800 text-white">
              <div className="flex pl-6 gap-2">
                <h1 className="font-bold opacity-90">HR:</h1>
                <div className="opacity-50">hr@university.edu / hr123</div>
              </div>
            </Card>
            <Card className="border-slate-600 bg-slate-800 text-white">
              <div className="flex pl-6 gap-2">
                <h1 className="font-bold opacity-90">Alumni:</h1>
                <div className="opacity-50">
                  lumni@university.edu / alumni123
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
