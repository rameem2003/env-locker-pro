"use client";
import React, { Suspense, use, useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TeamMemberType } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { removeMemberFromTeam } from "@/app/_actions/team.action";

const TeamMemberLoadingSkeleton = () => {
  return (
    <>
      <TableRow>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-10 w-full" />
        </TableCell>
      </TableRow>
    </>
  );
};

const TeamMemberRemoveConfirmationDialog = ({
  teamSlug,
  memberId,
}: {
  teamSlug: string;
  memberId: string;
}) => {
  const [loading, setLoading] = useState(false);
  const handleRemoveMember = async () => {
    setLoading(true);
    let responce = await removeMemberFromTeam(teamSlug, memberId);

    if (responce.message) {
      if (!responce.success) {
        toast.error(responce.message);
        setLoading(false);
      }
    }
    setLoading(false);
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="cursor-pointer" variant={"destructive"}>
            <Trash />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Are You Sure? </DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently remove the
            member from the team.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose
            render={
              <Button className="cursor-pointer" variant="outline">
                Cancel
              </Button>
            }
          />
          <Button
            disabled={loading}
            variant="destructive"
            onClick={handleRemoveMember}
            className="cursor-pointer"
            type="button"
          >
            {loading ? "Removing..." : "Remove Member"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const MembersTable = ({
  teamSlug,
  teamMembersPromise,
  loggedInUserId,
}: {
  teamSlug: string;
  teamMembersPromise: Promise<TeamMemberType[]>;
  loggedInUserId: string;
}) => {
  let teamMembers = use(teamMembersPromise);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // show a toast message when the env variables are saved successfully
  useEffect(() => {
    if (searchParams.get("tab") !== "member-removed-success") {
      return;
    }

    toast.success("Member removed successfully.", {
      id: "member-removed-success",
    });

    router.replace(pathname);
  }, [searchParams, router, pathname]);

  return (
    <Table>
      {/*<TableCaption>A list of your recent invoices.</TableCaption>*/}
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Email</TableHead>
          <TableHead className="text-right">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <Suspense fallback={<TeamMemberLoadingSkeleton />}>
          {teamMembers.map((member) => (
            <TableRow key={member.id}>
              <TableCell className="font-medium">{member.User.name}</TableCell>
              <TableCell className="font-medium">{member.role}</TableCell>
              <TableCell>{member.User.email}</TableCell>
              {loggedInUserId === member.user_id ? (
                <TableCell className=" text-right">
                  <span className=" font-bold">You</span>
                </TableCell>
              ) : (
                <TableCell className=" text-right">
                  {/*<Button className="cursor-pointer" variant={"destructive"}>
                    <Trash />
                  </Button>*/}
                  <TeamMemberRemoveConfirmationDialog
                    teamSlug={teamSlug}
                    memberId={member.user_id}
                  />
                </TableCell>
              )}
            </TableRow>
          ))}
        </Suspense>
      </TableBody>
      {/*<TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>*/}
    </Table>
  );
};

export default MembersTable;
