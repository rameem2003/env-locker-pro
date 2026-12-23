"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, TrashIcon } from "lucide-react";
import React, { useState } from "react";

const EnvRow = ({
  index,
  field,
  value,
  isEditable = false,
  onChange,
  onDelete,
}: {
  index: number;
  field: string;
  value: string;
  isEditable: boolean;
  onChange: (index: number, field: "key" | "value", value: string) => void;
  onDelete: (index: number) => void;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div className=" bg-accent p-2 flex items-center justify-between">
      <div className=" w-5/12">
        <Input
          value={field}
          onChange={(e) => onChange(index, "key", e.target.value)}
          className=" bg-accent border-none focus:ring-0 focus:ring-offset-0"
        />
      </div>
      <div className=" w-5/12">
        <Input
          onChange={(e) => onChange(index, "value", e.target.value)}
          type={isVisible ? "text" : "password"}
          value={value}
          className=" bg-accent border-none focus:ring-0 focus:ring-offset-0"
        />
      </div>
      <div className=" w-2/12 flex items-center justify-end gap-2">
        <Button
          className="cursor-pointer"
          variant="ghost"
          size="sm"
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? (
            <Eye className=" h-4 w-4" />
          ) : (
            <EyeOff className=" h-4 w-4" />
          )}
        </Button>
        {isEditable && (
          <Button
            className="cursor-pointer"
            onClick={() => onDelete(index)}
            variant={"destructive"}
          >
            <TrashIcon className=" h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default EnvRow;
