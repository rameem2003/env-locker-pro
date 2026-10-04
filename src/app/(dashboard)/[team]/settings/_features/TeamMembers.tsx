import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, RefreshCcw } from "lucide-react";
import MembersTable from "./MembersTable";
import { teamMemberList } from "@/app/_actions/team.action";
import MemberTableHeader from "./MemberTableHeader";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import AddTeamMemberModal from "./AddTeamMemberModal";

const TeamMembers = async ({ teamSlug }: { teamSlug: string }) => {
  // access the logged in user session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  // fetch the team members for the given teamSlug
  let teamMembersPromise = teamMemberList(teamSlug);

  // console.log(data);
  return (
    <Card className="mt-10 py-3 px-4">
      <section className=" flex items-start justify-between">
        <MemberTableHeader teamMembersPromise={teamMembersPromise} />

        <div className=" flex items-center justify-end gap-3">
          <AddTeamMemberModal teamSlug={teamSlug} />
          {/*<Button className="flex items-center gap-2 cursor-pointer">
            <RefreshCcw /> Refresh
          </Button>*/}
        </div>
      </section>

      <section className="mt-1">
        <MembersTable
          teamSlug={teamSlug}
          teamMembersPromise={teamMembersPromise}
          loggedInUserId={userId}
        />
      </section>
    </Card>
  );
};

export default TeamMembers;
