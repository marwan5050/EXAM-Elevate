
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SlashIcon } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function DashboardBreadcrumb() {
  const pathname = usePathname();
  const isId = (seg: string) => /^[a-fA-F0-9]{24}$/.test(seg);
  const segments = pathname.split("/").filter(Boolean);
  
  // Build breadcrumb items with proper paths
  const buildPath = (index: number) => {
    return "/" + segments.slice(0, index + 1).join("/");
  };

  return (
    <div className="p-4">
      <Breadcrumb>
        <BreadcrumbList>
          {/* HOME */}
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          {segments.length > 0 && (
            <BreadcrumbSeparator>
              <SlashIcon />
            </BreadcrumbSeparator>
          )}

          {segments.map((segment, index) => {
            // Skip displaying dashboard and MongoDB IDs
            if (segment === "dashboard" || isId(segment)) {
              return null;
            }

            const href = buildPath(index);
            const isLast = index === segments.length - 1;

            return (
              <div key={href} className="flex items-center">
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="text-blue-600 font-normal text-sm capitalize">
                      {segment.replace(/-/g, " ")}
                    </BreadcrumbPage>
                  ) : (
                    <div className="text-gray-400 capitalize">
                      <BreadcrumbLink asChild>
                        <Link href={href}>
                          {segment.replace(/-/g, " ")}
                        </Link>
                      </BreadcrumbLink>
                    </div>
                  )}
                </BreadcrumbItem>

                {!isLast && (
                  <BreadcrumbSeparator>
                    <SlashIcon />
                  </BreadcrumbSeparator>
                )}
              </div>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
