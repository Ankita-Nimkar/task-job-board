import React, { useState } from "react";
import { Text, Grid, GridItem, Input, Select, Button } from "@chakra-ui/react";
import { NavLink } from "react-router";
export const NewTaskPage = ({ setTasks }) => {
  const [newTask, setNewTask] = useState({
    title: "",
    status: "Todo",
    priority: "Medium",
    category: "Work",
    id: crypto.randomUUID(),
  });
  const handleChange = (e) => {
    const name = e.target.name;
    // console.log(type, name);

    setNewTask((prevData) => ({
      ...prevData,
      [name]: e.target.value,
    }));
  };
  const addTask = () => {
    setTasks((prevData) => [...prevData, newTask]);
  };
  return (
    <div className="page-container">
      <Text className="task-page-heading" as="b" fontSize="5xl">
        New Task
      </Text>

      <Grid
        templateAreas={`"input1 input2"
                  "input3 input4"`}
        gridTemplateRows={"1fr 1fr"}
        gridTemplateColumns={"1fr 1fr"}
        gap="2"
        fontSize="md"
        mt="20px"
      >
        <GridItem pl="2" area={"input1"}>
          <Text mb="8px">Title</Text>
          <Input
            type="text"
            name="title"
            value={newTask.title}
            onChange={handleChange}
            placeholder=""
            size="sm"
            padding=" 19px 0px 19px 15px"
            borderRadius="6px"
            isRequired
          />
        </GridItem>
        <GridItem pl="2" area={"input2"}>
          <Text mb="8px">Status</Text>
          <Select
            name="status"
            defaultValue={newTask.status}
            onChange={handleChange}
          >
            <option value="Todo">Todo</option>
            <option value="In progress">In progress</option>
            <option value="Done">Done</option>
          </Select>
        </GridItem>
        <GridItem pl="2" area={"input3"}>
          <Text mb="8px">Category</Text>
          <Select
            name="category"
            onChange={handleChange}
            defaultValue={newTask.category}
          >
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
          </Select>
        </GridItem>
        <GridItem pl="2" area={"input4"}>
          <Text mb="8px">Priority</Text>
          <Select
            name="priority"
            onChange={handleChange}
            defaultValue={newTask.priority}
          >
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Low">Low</option>
          </Select>
        </GridItem>
      </Grid>
      <NavLink to="/tasks">
        <Button mt="20px" position="absolute" right="25px" onClick={addTask}>
          Save
        </Button>
      </NavLink>
    </div>
  );
};
