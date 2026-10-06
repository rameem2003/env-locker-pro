"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PlusIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import {
  checkUserProjectPlanSubscription,
  createProject,
} from "@/app/_actions/project.action";
import { useActionState, useEffect, useState } from "react";

const NewProjectSheet = ({ team }: { team: string }) => {
  const [open, setOpen] = useState(false);
  const createProjectWithTeam = createProject.bind(null, team);
  const [state, formAction, isPending] = useActionState(
    createProjectWithTeam,
    null,
  );

  useEffect(() => {
    if (open) {
      console.log(open);
      checkUserProjectPlanSubscription(team);
    }
  }, [open]);

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <PlusIcon className="mr-2 h-4 w-4" /> New Project
          </Button>
        }
      />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>New Project</SheetTitle>
          <SheetDescription>
            Create a new project here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <form action={formAction}>
          <div className="grid flex-1 auto-rows-min gap-6 px-8">
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">Project Name</Label>
              <Input
                name="name"
                id="sheet-demo-name"
                placeholder="Enter a project name..."
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-email">Description</Label>
              <Textarea
                name="description"
                placeholder="Enter a description..."
                className="min-h-25"
              />
            </div>
          </div>
          <SheetFooter>
            <Button
              className="cursor-pointer"
              disabled={isPending}
              type="submit"
            >
              {isPending ? "Creating Project...." : "Create Project"}
            </Button>
            <SheetClose
              onClick={() => setOpen(false)}
              render={
                <Button className="cursor-pointer" variant="outline">
                  Close
                </Button>
              }
            />
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
};

export default NewProjectSheet;
