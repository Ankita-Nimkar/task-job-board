import React from "react";
import { Flex, Text, Spacer, Button } from "@chakra-ui/react";

import { IoMdAdd } from "react-icons/io";
import { Link } from "react-router";
export const TaskPageHeading = () => {
  return (
    <Flex alignItems="center" className="task-page-header">
      <Text className="task-page-heading" as="b" fontSize="5xl">
        Tasks
      </Text>
      <Spacer />
      <Link to="/tasks/new">
        <Button>
          <IoMdAdd />
          Task
        </Button>
      </Link>
    </Flex>
  );
};
