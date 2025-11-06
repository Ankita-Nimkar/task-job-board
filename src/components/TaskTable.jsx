import { React, useState } from "react";
import {
  Button,
  Text,
  Flex,
  Spacer,
  Icon,
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
  Center,
  Stack,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import { Link } from "react-router";
import { FaRegClock } from "react-icons/fa";
import { GoKebabHorizontal } from "react-icons/go";
import { ArrowUpDownIcon } from "@chakra-ui/icons";
import { ArrowDownIcon } from "@chakra-ui/icons";
import { ArrowBackIcon } from "@chakra-ui/icons";
import { ArrowUpIcon } from "@chakra-ui/icons";
import { CloseIcon } from "@chakra-ui/icons";
import { IoPersonOutline } from "react-icons/io5";
import { MdWorkOutline } from "react-icons/md";
import { RiCalendarTodoLine } from "react-icons/ri";
import { MdOutlineDoneOutline } from "react-icons/md";
import { EditModal } from "./EditModal";
export const TaskTable = ({ tasks, setTasks, originalData }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedTask, setSelectedTask] = useState({});
  const [isTitleAscClicked, setIsTitleAscClicked] = useState(false);
  const [isTitleDscClicked, setIsTitleDscClicked] = useState(false);
  const [isStatusAscClicked, setIsStatusAscClicked] = useState(false);
  const [isStatusDscClicked, setIsStatusDscClicked] = useState(false);
  const [isPriorityAscClicked, setIsPriorityAscClicked] = useState(false);
  const [isPriorityDscClicked, setIsPriorityDscClicked] = useState(false);
  const [isCategoryAscClicked, setIsCategoryAscClicked] = useState(false);
  const [isCategoryDscClicked, setIsCategoryDscClicked] = useState(false);
  let headTitleArrowSet = "";
  if (isTitleAscClicked) {
    headTitleArrowSet = <ArrowUpIcon />;
  } else if (isTitleDscClicked) {
    headTitleArrowSet = <ArrowDownIcon />;
  } else {
    headTitleArrowSet = <ArrowUpDownIcon />;
  }

  let headStatusArrowSet = "";
  if (isStatusAscClicked) {
    headStatusArrowSet = <ArrowUpIcon />;
  } else if (isStatusDscClicked) {
    headStatusArrowSet = <ArrowDownIcon />;
  } else {
    headStatusArrowSet = <ArrowUpDownIcon />;
  }

  let headPriorityArrowSet = "";
  if (isPriorityAscClicked) {
    headPriorityArrowSet = <ArrowUpIcon />;
  } else if (isPriorityDscClicked) {
    headPriorityArrowSet = <ArrowDownIcon />;
  } else {
    headPriorityArrowSet = <ArrowUpDownIcon />;
  }

  let headCategoryArrowSet = "";
  if (isCategoryAscClicked) {
    headCategoryArrowSet = <ArrowUpIcon />;
  } else if (isCategoryDscClicked) {
    headCategoryArrowSet = <ArrowDownIcon />;
  } else {
    headCategoryArrowSet = <ArrowUpDownIcon />;
  }
  const deleteTask = (id) => {
    setTasks((prevItems) => prevItems.filter((item) => item.id !== id));
  };
  const sortByAsc = () => {
    setIsTitleDscClicked(false);
    setIsTitleAscClicked(true);
    setIsStatusDscClicked(false);
    setIsStatusAscClicked(false);
    setIsCategoryAscClicked(false);
    setIsCategoryDscClicked(false);
    setIsPriorityDscClicked(false);
    setIsPriorityAscClicked(false);
    const sorted = [...tasks].sort((a, b) => {
      const titleA = a.title.toUpperCase(); // Convert to uppercase for case-insensitive sorting
      const titleB = b.title.toUpperCase();

      if (titleA < titleB) {
        return -1; // titleA comes before titleB
      }
      if (titleA > titleB) {
        return 1; // titleA comes after titleB
      }
      return 0; // titles are equal
    });
    setTasks(sorted);
  };

  const sortByDsc = () => {
    setIsTitleDscClicked(true);
    setIsTitleAscClicked(false);
    setIsStatusDscClicked(false);
    setIsStatusAscClicked(false);
    setIsCategoryAscClicked(false);
    setIsCategoryDscClicked(false);
    setIsPriorityDscClicked(false);
    setIsPriorityAscClicked(false);
    const sorted = [...tasks].sort((a, b) => {
      const titleA = a.title.toUpperCase(); // Convert to uppercase for case-insensitive sorting
      const titleB = b.title.toUpperCase();

      if (titleA > titleB) {
        return -1; // titleA comes before titleB
      }
      if (titleA < titleB) {
        return 1; // titleA comes after titleB
      }
      return 0; // titles are equal
    });

    setTasks(sorted);
  };

  const clearSort = () => {
    console.log(tasks);
    setIsTitleDscClicked(false);
    setIsTitleAscClicked(false);
    setIsStatusDscClicked(false);
    setIsStatusAscClicked(false);
    setIsCategoryAscClicked(false);
    setIsCategoryDscClicked(false);
    setIsPriorityDscClicked(false);
    setIsPriorityAscClicked(false);
    setTasks(originalData);
  };
  const sortByStatusAsc = () => {
    setIsTitleDscClicked(false);
    setIsTitleAscClicked(false);
    setIsStatusDscClicked(false);
    setIsStatusAscClicked(true);
    setIsCategoryAscClicked(false);
    setIsCategoryDscClicked(false);
    setIsPriorityDscClicked(false);
    setIsPriorityAscClicked(false);
    const statusOrder = ["Done", "In progress", "Todo"];
    const statusPriority = statusOrder.reduce((obj, status, index) => {
      obj[status] = index;
      return obj;
    }, {});
    const sorted = [...tasks].sort((a, b) => {
      const priorityA = statusPriority[a.status];
      const priorityB = statusPriority[b.status];
      return priorityA - priorityB;
    });

    setTasks(sorted);
  };

  const sortByStatusDsc = () => {
    setIsTitleDscClicked(false);
    setIsTitleAscClicked(false);
    setIsStatusDscClicked(true);
    setIsStatusAscClicked(false);
    setIsCategoryAscClicked(false);
    setIsCategoryDscClicked(false);
    setIsPriorityDscClicked(false);
    setIsPriorityAscClicked(false);
    const statusOrder = ["Todo", "In progress", "Done"];
    const statusPriority = statusOrder.reduce((obj, status, index) => {
      obj[status] = index;
      return obj;
    }, {});
    const sorted = [...tasks].sort((a, b) => {
      const priorityA = statusPriority[a.status];
      const priorityB = statusPriority[b.status];
      return priorityA - priorityB;
    });

    setTasks(sorted);
  };

  const sortByPriorityAsc = () => {
    setIsTitleDscClicked(false);
    setIsTitleAscClicked(false);
    setIsStatusDscClicked(false);
    setIsStatusAscClicked(false);
    setIsCategoryAscClicked(false);
    setIsCategoryDscClicked(false);
    setIsPriorityDscClicked(false);
    setIsPriorityAscClicked(true);
    const statusOrder = ["High", "Medium", "Low"];
    const statusPriority = statusOrder.reduce((obj, status, index) => {
      obj[status] = index;
      return obj;
    }, {});

    const sorted = [...tasks].sort((a, b) => {
      console.log(a.status);
      const priorityA = statusPriority[a.priority];
      const priorityB = statusPriority[b.priority];
      return priorityA - priorityB;
    });

    setTasks(sorted);
  };

  const sortByPriorityDsc = () => {
    setIsTitleDscClicked(false);
    setIsTitleAscClicked(false);
    setIsStatusDscClicked(false);
    setIsStatusAscClicked(false);
    setIsCategoryAscClicked(false);
    setIsCategoryDscClicked(false);
    setIsPriorityDscClicked(true);
    setIsPriorityAscClicked(false);
    const statusOrder = ["Low", "Medium", "High"];
    const statusPriority = statusOrder.reduce((obj, status, index) => {
      obj[status] = index;
      return obj;
    }, {});

    const sorted = [...tasks].sort((a, b) => {
      const priorityA = statusPriority[a.priority];
      const priorityB = statusPriority[b.priority];
      return priorityA - priorityB;
    });

    setTasks(sorted);
  };

  const sortByCategoryAsc = () => {
    setIsTitleDscClicked(false);
    setIsTitleAscClicked(false);
    setIsStatusDscClicked(false);
    setIsStatusAscClicked(false);
    setIsCategoryAscClicked(true);
    setIsCategoryDscClicked(false);
    setIsPriorityDscClicked(false);
    setIsPriorityAscClicked(false);
    const statusOrder = ["Personal", "Work"];
    const statusPriority = statusOrder.reduce((obj, status, index) => {
      obj[status] = index;
      return obj;
    }, {});

    const sorted = [...tasks].sort((a, b) => {
      const priorityA = statusPriority[a.category];
      const priorityB = statusPriority[b.category];
      return priorityA - priorityB;
    });

    setTasks(sorted);
  };

  const sortByCategoryDsc = () => {
    setIsTitleDscClicked(false);
    setIsTitleAscClicked(false);
    setIsStatusDscClicked(false);
    setIsStatusAscClicked(false);
    setIsCategoryAscClicked(false);
    setIsCategoryDscClicked(true);
    setIsPriorityDscClicked(false);
    setIsPriorityAscClicked(false);
    const statusOrder = ["Work", "Personal"];
    const statusPriority = statusOrder.reduce((obj, status, index) => {
      obj[status] = index;
      return obj;
    }, {});

    const sorted = [...tasks].sort((a, b) => {
      const priorityA = statusPriority[a.category];
      const priorityB = statusPriority[b.category];
      return priorityA - priorityB;
    });

    setTasks(sorted);
  };

  return (
    <TableContainer className="table-container">
      <Table variant="simple">
        <Thead className="table-head">
          <Tr>
            <Th color="white">
              <Menu>
                <MenuButton as={Button} rightIcon={headTitleArrowSet}>
                  Title
                </MenuButton>
                <MenuList>
                  <MenuItem onClick={sortByAsc}>
                    <ArrowUpIcon />
                    Asc
                  </MenuItem>
                  <MenuItem onClick={sortByDsc}>
                    <ArrowDownIcon />
                    Desc
                  </MenuItem>
                  <MenuItem onClick={clearSort}>
                    <CloseIcon />
                    Clear sort
                  </MenuItem>
                </MenuList>
              </Menu>
            </Th>
            <Th color="white">
              <Menu>
                <MenuButton as={Button} rightIcon={headStatusArrowSet}>
                  Status
                </MenuButton>
                <MenuList>
                  <MenuItem onClick={sortByStatusAsc}>
                    <ArrowUpIcon />
                    Asc
                  </MenuItem>
                  <MenuItem onClick={sortByStatusDsc}>
                    <ArrowDownIcon />
                    Desc
                  </MenuItem>
                  <MenuItem onClick={clearSort}>
                    <CloseIcon />
                    Clear sort
                  </MenuItem>
                </MenuList>
              </Menu>
            </Th>

            <Th color="white">
              <Menu>
                <MenuButton as={Button} rightIcon={headPriorityArrowSet}>
                  Priority
                </MenuButton>
                <MenuList>
                  <MenuItem onClick={sortByPriorityAsc}>
                    <ArrowUpIcon />
                    Asc
                  </MenuItem>
                  <MenuItem onClick={sortByPriorityDsc}>
                    <ArrowDownIcon />
                    Desc
                  </MenuItem>
                  <MenuItem onClick={clearSort}>
                    <CloseIcon />
                    Clear sort
                  </MenuItem>
                </MenuList>
              </Menu>
            </Th>

            <Th color="white">
              <Menu>
                <MenuButton as={Button} rightIcon={headCategoryArrowSet}>
                  Category
                </MenuButton>
                <MenuList>
                  <MenuItem onClick={sortByCategoryAsc}>
                    <ArrowUpIcon />
                    Asc
                  </MenuItem>
                  <MenuItem onClick={sortByCategoryDsc}>
                    <ArrowDownIcon />
                    Desc
                  </MenuItem>
                  <MenuItem onClick={clearSort}>
                    <CloseIcon />
                    Clear sort
                  </MenuItem>
                </MenuList>
              </Menu>
            </Th>
            <Th color="white"></Th>
          </Tr>
        </Thead>

        <Tbody>
          {tasks &&
            tasks.map((task) => (
              <Tr
                key={task.id}
                _hover={{
                  bg: "#1e293b80",
                }}
              >
                <Td>{task.title}</Td>
                <Td>
                  <Flex alignItems="center" gap="0.5rem">
                    {task.status === "In progress" ? (
                      <FaRegClock />
                    ) : task.status === "Todo" ? (
                      <RiCalendarTodoLine />
                    ) : (
                      <MdOutlineDoneOutline />
                    )}
                    {task.status}
                  </Flex>
                </Td>
                <Td>
                  <Flex alignItems="center" gap="0.5rem">
                    {task.priority === "Medium" ? (
                      <ArrowBackIcon />
                    ) : task.priority === "High" ? (
                      <ArrowUpIcon />
                    ) : (
                      <ArrowDownIcon />
                    )}
                    {task.priority}
                  </Flex>
                </Td>
                <Td>
                  <Flex alignItems="center" gap="0.5rem">
                    {task.category === "Work" ? (
                      <MdWorkOutline />
                    ) : (
                      <IoPersonOutline />
                    )}
                    {task.category}
                  </Flex>
                </Td>
                <Td>
                  <Menu>
                    <MenuButton>
                      <Icon as={GoKebabHorizontal} />
                    </MenuButton>
                    <MenuList>
                      <MenuItem
                        onClick={() => (setSelectedTask(task), onOpen())}
                      >
                        Edit
                      </MenuItem>
                      {isOpen && (
                        <EditModal
                          selectedTask={selectedTask}
                          isOpen={isOpen}
                          onClose={onClose}
                          setTasks={setTasks}
                          tasks={tasks}
                        />
                      )}
                      <MenuItem onClick={() => deleteTask(task.id)}>
                        Delete
                      </MenuItem>
                    </MenuList>
                  </Menu>
                </Td>
              </Tr>
            ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};
