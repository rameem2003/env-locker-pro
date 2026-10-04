import ProjectCard from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ProjectType } from "@/lib/types";
import { PlusIcon } from "lucide-react";
import React from "react";
import NewProjectSheet from "./_features/NewProjectSheet";
import { getAllProjects } from "@/app/_actions/project.action";
import { Card } from "@/components/ui/card";

const page = async ({ params }: { params: Promise<{ team: string }> }) => {
  let data = await params;
  // console.log("Team", data);
  const projects = await getAllProjects(data.team);
  // console.log(projects);

  return (
    <main className=" py-3 px-6">
      <section className=" flex items-start justify-between">
        <div>
          <h2 className=" font-heading text-2xl">Projects</h2>
          <h3 className=" font-medium text-sm text-gray-400">
            Manage your environments and secret keys for your projects
          </h3>
        </div>

        <NewProjectSheet team={data.team} />
      </section>

      <Separator className=" bg-gray-200 h-px my-4" />

      {projects.length == 0 && (
        <Card className="border-l-6 py-2 border-accent w-full">
          <p className=" text-base px-4 text-white font-bold">
            No Projects Created In This Team
          </p>
        </Card>
      )}

      <section className=" flex flex-wrap justify-between items-start gap-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} data={project} team={data.team} />
        ))}
      </section>
    </main>
  );
};

export default page;
