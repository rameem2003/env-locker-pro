"use client";
import { ProjectType } from "@/lib/types";
import React, { useEffect } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import Link from "next/link";
import DeleteProjectModal from "./delete-project-modal";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import EditProjectSheet from "./edit-project-sheet";

const ProjectCard = ({
  data,
  team,
}: {
  data: Omit<ProjectType, "env_store">;
  team: string;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // show a toast message when the env variables are saved successfully
  useEffect(() => {
    if (searchParams.get("tab") !== "project-deleted-success") {
      return;
    }

    toast.success("Project removed successfully.", {
      id: "project-deleted-success",
    });

    router.replace(pathname);
  }, [searchParams, router, pathname]);

  // show a toast message when the env variables are saved successfully
  useEffect(() => {
    if (searchParams.get("tab") !== "project-updated-success") {
      return;
    }

    toast.success("Project updated successfully.", {
      id: "project-updated-success",
    });

    router.replace(pathname);
  }, [searchParams, router, pathname]);

  return (
    <Card className=" border-l-6 border-accent w-full md:w-[49.5%] flex flex-row items-start justify-between">
      <Link href={`/console/${team}/${data.slug}`} className=" w-10/12">
        <div className=" flex items-start justify-between">
          <CardHeader className=" w-full">
            <CardTitle>{data.name}</CardTitle>
            <span className=" text-xs text-gray-400 block mb-2">
              {data.slug}
            </span>
            <CardDescription>{data.description}</CardDescription>
          </CardHeader>
        </div>
      </Link>
      <div className=" w-2/12 flex items-start flex-col gap-2 mr-4">
        <div>
          <EditProjectSheet
            team={team}
            project={data.slug}
            projectName={data.name}
            projectDescription={data.description || ""}
          />
        </div>

        <div>
          <DeleteProjectModal team={team} project={data.slug} />
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;
