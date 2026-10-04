"use client";
import React, { useState } from "react";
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
import { Button } from "./ui/button";
import { TrashIcon } from "lucide-react";
import { deleteProject } from "@/app/_actions/project.action";
import { toast } from "sonner";

const DeleteProjectModal = ({
  team,
  project,
}: {
  team: string;
  project: string;
}) => {
  const [loading, setLoading] = useState(false);

  const handleRemoveProject = async () => {
    setLoading(true);
    let responce = await deleteProject(team, project);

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
            <TrashIcon className=" h-4 w-4" />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Are You Sure? </DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently remove the
            project from the team.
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
            onClick={handleRemoveProject}
            className="cursor-pointer"
            type="button"
          >
            {loading ? "Removing..." : "Remove Project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteProjectModal;
