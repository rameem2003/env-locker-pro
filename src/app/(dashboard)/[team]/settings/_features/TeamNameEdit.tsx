"use client";
import { updateTeamName } from "@/app/_actions/team.action";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

const TeamNameEdit = ({ teamName }: { teamName: string }) => {
  const searchParams = useSearchParams();
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();

  // console.log("params", params);

  const updateTeamNameWithTeamSlug = updateTeamName.bind(
    null,
    params.team as string,
  );
  const [state, formAction, isPending] = useActionState(
    updateTeamNameWithTeamSlug,
    null,
  );

  useEffect(() => {
    if (searchParams.get("tab") !== "team-name-updated") {
      return;
    }

    toast.success("Team name updated successfully.", {
      id: "team-name-updated-success",
    });

    router.replace(pathname);
  }, [searchParams, router, pathname]);

  return (
    <Card className="mt-10 py-3 px-4">
      <section className=" flex items-start justify-between">
        <div>
          <h2 className=" font-heading text-2xl">Team</h2>
          <h3 className=" font-medium text-sm text-gray-400">
            Update your team name
          </h3>
        </div>
      </section>

      <section className="mt-1">
        <form action={formAction}>
          <div className="grid gap-2 mb-3">
            <Label htmlFor="sheet-demo-name">
              Project Name <span className=" text-red-500">*</span>{" "}
            </Label>
            <Input
              defaultValue={teamName}
              name="name"
              id="sheet-demo-name"
              placeholder="Enter a project name..."
            />
          </div>

          <Button className="cursor-pointer" disabled={isPending} type="submit">
            {isPending ? "Updating..." : "Update Team Name"}
          </Button>
        </form>
      </section>
    </Card>
  );
};

export default TeamNameEdit;
