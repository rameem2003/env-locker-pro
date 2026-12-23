"use client";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Clipboard, CopyIcon, RefreshCcw, UploadIcon } from "lucide-react";
import EnvRow from "./EnvRow";
import PasteEnvSheet from "./PasteEnvSheet";
import { ProjectType } from "@/lib/types";
import { updateEnvVariables } from "@/app/_actions/project.action";
import { toast } from "sonner";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type EnvVariable = {
  key: string;
  value: string;
};

const EnvMainWindow = ({
  team,
  project,
  projectData,
  isEditable = false,
}: {
  isEditable: boolean;
  team: string;
  project: string;
  projectData: ProjectType;
}) => {
  const [loading, setLoading] = useState(false);
  const [envMode, setEnvMode] = useState<"DEV" | "PREVIEW" | "PRODUCTION">(
    "DEV",
  );
  const [envArray, setEnvArray] = useState<EnvVariable[]>([]);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // convert envText to array of key-value pairs
  const envTextToArray = (envText: string): EnvVariable[] => {
    let arr = envText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const separatorIndex = line.indexOf("=");

        if (separatorIndex === -1) {
          return {
            key: line,
            value: "",
          };
        }

        return {
          key: line.slice(0, separatorIndex),
          value: line.slice(separatorIndex + 1),
        };
      });

    return arr;
  };
  // convert array of key-value pairs to envText
  const envArrayToText = (array: EnvVariable[]) => {
    return array.map((env) => `${env.key}=${env.value}`).join("\n");
  };

  // set the envArray state when the component mounts and when the envMode changes
  useEffect(() => {
    // extract env variables from projectData.env_store based on envMode
    let env = projectData.env_store.find((env) => env.mode === envMode);

    // convert env.value to array of key-value pairs
    let arr = envTextToArray(env ? env.value : "");

    // set envArray state
    setEnvArray(arr);
  }, [envMode]);

  // show a toast message when the env variables are saved successfully
  useEffect(() => {
    if (searchParams.get("tab") !== "env-saved") {
      return;
    }

    toast.success("Environment variables saved successfully.", {
      id: "env-saved-success",
    });

    router.replace(pathname);
  }, [searchParams, router, pathname]);

  const handleEnvChange = (
    index: number,
    field: "key" | "value",
    value: string,
  ) => {
    setEnvArray((prev) =>
      prev.map((env, i) =>
        i === index
          ? {
              ...env,
              [field]: value,
            }
          : env,
      ),
    );
  };

  // update the env variables in the database when the user clicks on the save button
  const saveEnvVariables = async () => {
    try {
      setLoading(true);
      // convert envArray to text
      let envText = envArrayToText(envArray);

      // call the updateEnvVariables action
      toast.promise(updateEnvVariables(team, project, envMode, envText), {
        loading: "Saving environment variables...",
        success: "Environment variables updated successfully",
        error: "Failed to update environment variables",
      });
      // toast.success("Environment variables updated successfully");
      // await updateEnvVariables(team, project, envMode, envText);
    } catch (error: any) {
      console.log("error message: " + error.message);
      if (error.message.includes("NEXT_REDIRECT")) return;
      toast.error("Failed to update environment variables");
    } finally {
      setLoading(false);
    }
  };

  // copy the env variables to the clipboard when the user clicks on the copy button
  const copyEnvVariables = () => {
    // convert envArray to text
    let envText = envArrayToText(envArray);

    // copy to clipboard
    navigator.clipboard.writeText(envText);

    toast.success("Environment variables copied to clipboard");
  };

  // delete the env variable row when the user clicks on the delete button
  const deleteEnvRow = (index: number) => {
    setEnvArray((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <section>
      <div>
        <h2 className=" font-semibold text-lg uppercase">Credentials</h2>
        <Tabs defaultValue="development" className="w-100 mt-4">
          <TabsList>
            <TabsTrigger onClick={() => setEnvMode("DEV")} value="development">
              Development
            </TabsTrigger>
            <TabsTrigger onClick={() => setEnvMode("PREVIEW")} value="preview">
              Preview
            </TabsTrigger>
            <TabsTrigger
              onClick={() => setEnvMode("PRODUCTION")}
              value="production"
            >
              Production
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <div className=" flex items-start justify-between">
            <div>
              <CardTitle>{envMode}</CardTitle>
              <CardDescription>
                These are your {envMode.toLowerCase()} environment variables.
              </CardDescription>
            </div>

            <div className="flex gap-2 justify-end">
              <Button onClick={copyEnvVariables} className="cursor-pointer">
                <CopyIcon className="mr-2 h-4 w-4" /> Copy
              </Button>

              {isEditable && (
                <PasteEnvSheet
                  team={team}
                  project={project}
                  envMode={envMode}
                />
              )}

              {isEditable && (
                <Button
                  disabled={loading}
                  onClick={saveEnvVariables}
                  className="bg-green-500 hover:bg-green-600 text-white cursor-pointer"
                >
                  {loading ? (
                    <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <UploadIcon className="mr-2 h-4 w-4" />
                  )}
                  {loading ? "Saving..." : "Save"}
                </Button>
              )}
            </div>
          </div>
          <Separator className=" bg-gray-200 h-px" />
        </CardHeader>

        {envArray.length === 0 ? (
          <CardContent>
            <Card className=" py-10 flex items-center justify-center">
              {isEditable ? (
                <PasteEnvSheet
                  team={team}
                  project={project}
                  envMode={envMode}
                />
              ) : (
                // soon the workspace owner will be add env variables

                <p className=" capitalize">
                  soon the workspace owner will be add env variables
                </p>
              )}
            </Card>
          </CardContent>
        ) : (
          <CardContent>
            <div className="flex items-center justify-between mb-5">
              <div className=" w-5/12">
                <span className=" text-sm font-normal text-gray-400">Key</span>
              </div>
              <div className=" w-5/12">
                <span className=" text-sm font-normal text-gray-400">
                  Value
                </span>
              </div>
              <div className=" w-2/12">
                <span className=" text-sm font-normal text-gray-400 text-right block">
                  Action
                </span>
              </div>
            </div>

            {envArray.map((env, index) => (
              <EnvRow
                key={index}
                field={env.key}
                value={env.value}
                index={index}
                isEditable={isEditable}
                onChange={handleEnvChange}
                onDelete={deleteEnvRow}
              />
            ))}
          </CardContent>
        )}
      </Card>
    </section>
  );
};

export default EnvMainWindow;
