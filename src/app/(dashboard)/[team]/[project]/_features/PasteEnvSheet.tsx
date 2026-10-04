"use client";
import { saveEnvVariables } from "@/app/_actions/project.action";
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
import { Textarea } from "@/components/ui/textarea";
import { Clipboard } from "lucide-react";
import { useActionState } from "react";

const PasteEnvSheet = ({
  team,
  project,
  envMode,
}: {
  team: string;
  project: string;
  envMode: "DEV" | "PREVIEW" | "PRODUCTION";
}) => {
  const saveEnvWithMetaData = saveEnvVariables.bind(null, {
    team,
    project,
    envMode,
  });
  const [state, formAction, isPending] = useActionState(
    saveEnvWithMetaData,
    null,
  );
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button className="cursor-pointer">
            <Clipboard className="mr-2 h-4 w-4" /> Paste Env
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
              <Label htmlFor="env">Paste Your ENV Text</Label>
              <Textarea
                id="env"
                name="env"
                placeholder="Enter a description..."
                className="min-h-50 h-50"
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

export default PasteEnvSheet;
