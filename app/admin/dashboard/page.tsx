import {
  HomeIcon,
  CheckBadgeIcon,
  UsersIcon,
  CalendarDateRangeIcon,
  DocumentPlusIcon,
  ChartBarIcon,
  ArrowLeftStartOnRectangleIcon,
} from "@heroicons/react/24/outline";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-24 shrink-0 items-center gap-2  bg-slate-950 text-white">
          <div className="flex items-center gap-2 px-3">
            <SidebarTrigger />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <div className="text-3xl text-white font-bold">
                    Admin Dashboard
                  </div>
                  <div className="text-slate-300">
                    Welcome back, admin@university.edu
                  </div>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-10 bg-slate-950">
          <div className="grid auto-rows-min gap-4 grid-cols-2 md:grid-cols-4">
            <Card className="w-full bg-slate-800 border-slate-600 text-white">
              <CardHeader>
                <CardTitle className="flex justify-between">
                  <div className="pt-2 text-[14px] text-slate-300">
                    Total Alumni
                  </div>
                  <div className="h-8 w-8 bg-blue-600 rounded-lg p-1">
                    <UsersIcon className="h-6 w-6" />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardFooter className="text-2xl font-bold">26</CardFooter>
            </Card>
            <Card className="w-full bg-slate-800 border-slate-600 text-white">
              <CardHeader>
                <CardTitle className="flex justify-between">
                  <div className="pt-2 text-[14px] text-slate-300">
                    Pending Approvals
                  </div>
                  <div className="h-8 w-8 bg-yellow-600 rounded-lg p-1">
                    <CheckBadgeIcon className="h-6 w-6" />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardFooter className="text-2xl font-bold">26</CardFooter>
            </Card>
            <Card className="w-full bg-slate-800 border-slate-600 text-white">
              <CardHeader>
                <CardTitle className="flex justify-between">
                  <div className="pt-2 text-[14px] text-slate-300">Events</div>
                  <div className="h-8 w-8 bg-blue-400 rounded-lg p-1">
                    <CalendarDateRangeIcon className="h-6 w-6" />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardFooter className="text-2xl font-bold">26</CardFooter>
            </Card>
            <Card className="w-full bg-slate-800 border-slate-600 text-white">
              <CardHeader>
                <CardTitle className="flex justify-between">
                  <div className="pt-2 text-[14px] text-slate-300">
                    News Posts
                  </div>
                  <div className="h-8 w-8 bg-green-500 rounded-lg p-1">
                    <DocumentPlusIcon className="h-6 w-6" />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardFooter className="text-2xl font-bold">26</CardFooter>
            </Card>
          </div>
          <div className="grid auto-rows-min gap-4 md:grid-cols-2 mt-6">
            <Card className="w-full bg-slate-800 border-slate-600 text-white">
              <CardHeader>
                <CardTitle>Recent Registrations</CardTitle>
                <CardDescription>Pending approval</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-900 border-slate-600 border flex justify-between p-2 mb-4">
                  <div>
                    <div className="font-bold">Alumni 1</div>
                    <div className="text-[13px] text-slate-300">
                      alumni1@university.edu
                    </div>
                  </div>
                  <div className=" bg-yellow-600 h-6 text-[13px] mt-2 mr-2 pl-2 pr-2 rounded-[5px] text-center">
                    Pending
                  </div>
                </div>
                <div className="bg-slate-900 border-slate-600 border flex justify-between p-2 mb-4">
                  <div>
                    <div className="font-bold">Alumni 2</div>
                    <div className="text-[13px] text-slate-300">
                      alumni12@university.edu
                    </div>
                  </div>
                  <div className=" bg-yellow-600 h-6 text-[13px] mt-2 mr-2 pl-2 pr-2 rounded-[5px] text-center">
                    Pending
                  </div>
                </div>
                <div className="bg-slate-900 border-slate-600 border flex justify-between p-2 mb-4">
                  <div>
                    <div className="font-bold">Alumni 3</div>
                    <div className="text-[13px] text-slate-300">
                      alumni13@university.edu
                    </div>
                  </div>
                  <div className=" bg-yellow-600 h-6 text-[13px] mt-2 mr-2 pl-2 pr-2 rounded-[5px] text-center">
                    Pending
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-2"></CardFooter>
            </Card>
            <Card className="w-full bg-slate-800 border-slate-600 text-white">
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>Next 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-900 border-slate-600 border flex justify-between p-2 mb-4">
                  <div>
                    <div className="font-bold">Seminar</div>
                    <div className="text-[13px] text-slate-300">
                      Nov 1, 2025
                    </div>
                  </div>
                  <div className=" h-6 text-[13px] mt-2 mr-2 pl-2 pr-2 rounded-[5px] text-center text-pink-400">
                    <CalendarDateRangeIcon className="h-6 w-6" />
                  </div>
                </div>
                <div className="bg-slate-900 border-slate-600 border flex justify-between p-2 mb-4">
                  <div>
                    <div className="font-bold">Alumni Reunion</div>
                    <div className="text-[13px] text-slate-300">
                      Oct 25, 2025
                    </div>
                  </div>
                  <div className="text-pink-400 h-6 text-[13px] mt-2 mr-2 pl-2 pr-2 rounded-[5px] text-center">
                    <CalendarDateRangeIcon className="h-6 w-6" />
                  </div>
                </div>
                <div className="bg-slate-900 border-slate-600 border flex justify-between p-2 mb-4">
                  <div>
                    <div className="font-bold">Job Fair</div>
                    <div className="text-[13px] text-slate-300">
                      Oct 28, 2025
                    </div>
                  </div>
                  <div className=" text-pink-400 h-6 text-[13px] mt-2 mr-2 pl-2 pr-2 rounded-[5px] text-center">
                    <CalendarDateRangeIcon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-2"></CardFooter>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
