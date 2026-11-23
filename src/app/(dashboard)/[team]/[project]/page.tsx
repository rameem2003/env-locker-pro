import { Separator } from "@/components/ui/separator";
import EnvMainWindow from "./_features/EnvMainWindow";
import { getProject } from "@/app/_actions/project.action";
import DeleteProjectModal from "@/components/delete-project-modal";
import EditProjectSheet from "@/components/edit-project-sheet";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const page = async ({
  params,
}: {
  params: Promise<{
    team: string;
    project: string; // Optional array because it's an optional catch-all
  }>;
}) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;

  let data = await params;
  let projectData = await getProject(data.team, data.project);

  // console.log("data", projectData);

  return (
    <main className=" py-3 px-6">
      <section className=" flex items-start justify-between">
        <div>
          <h2 className=" font-heading text-2xl capitalize">
            {projectData.name}
          </h2>
          <h3 className=" font-medium text-sm text-gray-400">
            Manage your environments and secret keys for your projects
          </h3>
        </div>

        {user?.id === projectData.team.team_owner && (
          <div className="flex gap-2">
            <EditProjectSheet
              team={data.team}
              project={projectData.slug}
              projectName={projectData.name}
              projectDescription={projectData.description || ""}
            />
            <DeleteProjectModal team={data.team} project={projectData.slug} />
          </div>
        )}
      </section>

      <Separator className=" bg-gray-200 h-px my-4" />

      <EnvMainWindow
        isEditable={user?.id === projectData.team.team_owner}
        team={data.team}
        project={data.project}
        projectData={projectData}
      />
    </main>
  );
};

export default page;
