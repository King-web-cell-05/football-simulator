
import { NextRequest } from "next/server";
import { notificationProxy } from "@/lib/notification-proxy";

export async function PATCH(request: NextRequest) {
  return notificationProxy(request, "PATCH", "/read-all");
}
