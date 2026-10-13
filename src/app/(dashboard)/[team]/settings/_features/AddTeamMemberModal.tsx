"use client";
import {
  addNewMemberToTeam,
  checkTeamsMembershipSubscription,
  createTeam,
} from "@/app/_actions/team.action";
import { Button } from "@/components/ui/button";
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
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, PlusIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";

const AddTeamMemberModal = ({ teamSlug }: { teamSlug: string }) => {
  const [open, setOpen] = useState(false);
  const addTeamMemberWithTeamSlug = addNewMemberToTeam.bind(null, teamSlug);

  const [state, formAction, isPending] = useActionState(
    addTeamMemberWithTeamSlug,
    null,
  );
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // check the subscription plan of the user and show a toast message if the user is on free plan
  useEffect(() => {
    if (open) {
      console.log(open);
      checkTeamsMembershipSubscription(teamSlug);
    }
  }, [open]);

  // Handle success state
  useEffect(() => {
    if (!state?.message) return;

    if (!state?.success) {
      toast.error(state?.message);
    }
  }, [state]);

  // show a toast message when the env variables are saved successfully
  useEffect(() => {
    if (searchParams.get("tab") !== "member-added-success") {
      return;
    }

    toast.success("Member added successfully.", {
      id: "member-added-success",
    });

    router.replace(pathname);
  }, [searchParams, router, pathname]);

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Plus /> Add Member
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add Member</DialogTitle>
          <DialogDescription>
            Add a new member to your team by entering their email address. The
            member will automatically added to your team.
          </DialogDescription>
        </DialogHeader>
        <form action={formAction} className="grid gap-4 py-4">
          <section className="mb-8">
            <div>
              <Label htmlFor="name-1">
                Member Email Address <span className=" text-red-500">*</span>
              </Label>
              <Input
                id="name-1"
                name="member-email"
                placeholder="Enter Member Valid Email"
              />
            </div>
          </section>
          <DialogFooter className="">
            <DialogClose
              render={
                <Button onClick={() => setOpen(false)} variant="outline">
                  Cancel
                </Button>
              }
            />
            <Button
              className="cursor-pointer"
              disabled={isPending}
              type="submit"
            >
              {isPending ? "Pls Wait" : "Add Member"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddTeamMemberModal;
