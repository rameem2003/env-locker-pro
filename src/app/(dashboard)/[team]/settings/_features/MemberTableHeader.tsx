"use client";
import React, { use } from "react";
import { TeamMemberType } from "@/lib/types";

const MemberTableHeader = ({
  teamMembersPromise,
}: {
  teamMembersPromise: Promise<TeamMemberType[]>;
}) => {
  let teamMembers = use(teamMembersPromise);

  return (
    <div>
      <h2 className=" font-heading text-2xl">Members</h2>
      <h3 className=" font-medium text-sm text-gray-400">
        {teamMembers.length > 1 ? `${teamMembers.length} members` : "1 member"}
      </h3>
    </div>
  );
};

export default MemberTableHeader;
