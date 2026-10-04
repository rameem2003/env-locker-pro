"use client";
import { createTeam } from "@/app/_actions/team.action";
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
import { PlusIcon } from "lucide-react";
import { useActionState } from "react";

const NewTeamModal = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) => {
  const [state, formAction, isPending] = useActionState(createTeam, null);

  console.log(state);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* <DialogTrigger
          render={
            <Button
            type="button"
            className="w-full bg-transparent hover:bg-transparent hover:text-accent-foreground focus:bg-transparent focus:text-accent-foreground"
            >
            <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
            <PlusIcon className="size-4 text-white" />
            </div>
            <div className="font-medium text-muted-foreground">Add team</div>
            </Button>
            }
            /> */}
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add team</DialogTitle>
          <DialogDescription>
            Create a new team here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <form action={formAction} className="grid gap-4 py-4">
          <section className="mb-8">
            <div>
              <Label htmlFor="name-1">Team name</Label>
              <Input id="name-1" name="name" placeholder="Team name" />
            </div>
          </section>
          <DialogFooter className="">
            <DialogClose
              render={
                <Button className="cursor-pointer" variant="outline">
                  Cancel
                </Button>
              }
            />
            <Button
              className="cursor-pointer"
              disabled={isPending}
              type="submit"
            >
              {isPending ? "Pls Wait" : "Create Team"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewTeamModal;
