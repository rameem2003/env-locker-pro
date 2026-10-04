"use client";
import React, { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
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
import { Pen } from "lucide-react";
import { Input } from "./ui/input";
import { updateProject } from "@/app/_actions/project.action";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";

const EditProjectSheet = ({
  team,
  project,
  projectName,
  projectDescription,
}: {
  team: string;
  project: string;
  projectName: string;
  projectDescription?: string;
}) => {
  const updateProjectWithMeta = updateProject.bind(null, { team, project });
  const [state, formAction, isPending] = useActionState(
    updateProjectWithMeta,
    null,
  );

  useEffect(() => {
    if (state?.message) {
      if (state?.success) {
        toast.error(state.message, {
          id: "update-project-failed",
        });
      }
    }
  }, [state]);
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button className="cursor-pointer">
            <Pen className=" h-4 w-4" />
          </Button>
        }
      />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Update Project</SheetTitle>
          <SheetDescription>
            Update your project here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <form action={formAction}>
          <div className="grid flex-1 auto-rows-min gap-6 px-8">
            <div className="grid gap-3">
              <Label htmlFor="project-name">
                Project Name <span className="text-red-500">*</span>
              </Label>
              <Input
                defaultValue={projectName}
                id="project-name"
                name="project-name"
                placeholder="Enter a project name..."
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="project-description">Project Description</Label>
              <Textarea
                defaultValue={projectDescription}
                id="project-description"
                name="project-description"
                placeholder="Enter a description..."
                className="min-h-25 h-25"
              />
            </div>
          </div>
          <SheetFooter>
            <Button
              className="cursor-pointer"
              disabled={isPending}
              type="submit"
            >
              {isPending ? "Saving...." : "Save Changes"}
            </Button>
            <SheetClose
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

export default EditProjectSheet;
