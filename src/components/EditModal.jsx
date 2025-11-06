import React, { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  Text,
  Grid,
  GridItem,
  Input,
  Select,
} from "@chakra-ui/react";

export const EditModal = ({
  isOpen,
  onClose,
  selectedTask,

  setTasks,
}) => {
  const [editTask, setEditTask] = useState({
    title: selectedTask.title,
    status: selectedTask.status,
    priority: selectedTask.priority,
    category: selectedTask.category,
    id: selectedTask.id,
  });

  const handleChange = (e) => {
    const name = e.target.name;
    // console.log(type, name);
    setEditTask((prevData) => ({
      ...prevData,
      [name]: e.target.value,
    }));
  };
  const handleEdit = () => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === editTask.id ? { ...editTask, id: editTask.id } : task
      )
    );
    onClose();
  };
  return (
    <Modal blockScrollOnMount={false} isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit Task</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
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
                value={editTask.title}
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
                defaultValue={editTask.status}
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
                defaultValue={editTask.category}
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
                defaultValue={editTask.priority}
              >
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Low">Low</option>
              </Select>
            </GridItem>
          </Grid>
        </ModalBody>

        <ModalFooter>
          <Button colorScheme="blue" mr={3} onClick={handleEdit}>
            Save
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
