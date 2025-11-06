import {
  IconButton,
  Skeleton,
  useColorMode,
  Flex,
  Box,
  HStack,
  VStack,
  Button,
  Image,
  Text,
} from "@chakra-ui/react";
import { Link as ReactRouterLink } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";
import logoImageLight from "../assets/images/JOB_light-removebg-preview.png";
import logoImageDark from "../assets/images/JOB_dark-removebg-preview.png";
import {
  MoonIcon,
  SunIcon,
  HamburgerIcon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/icons";
import { useState } from "react";
import "./header.css";
export const Header = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <Flex
      align="center"
      justify="space-between"
      wrap="wrap"
      padding={4}
      className="nav"
    >
      <Box>
        <Image
          className="logo-image"
          src={colorMode === "light" ? logoImageDark : logoImageLight}
          alt="Dan Abramov"
        />
      </Box>
      <IconButton onClick={toggleColorMode} variant="outline" size="sm">
        {colorMode === "light" ? <SunIcon /> : <MoonIcon />}
      </IconButton>

      <HStack spacing={8} display={{ base: "none", md: "flex" }}>
        <Button>
          <ChakraLink as={ReactRouterLink} to="/tasks">
            Tasks Board
          </ChakraLink>
        </Button>
        <Button>
          <ChakraLink as={ReactRouterLink} to="/jobs">
            Jobs Listing
          </ChakraLink>
        </Button>
        <ChakraLink as={ReactRouterLink} to="/login">
          <Button>Login</Button>
        </ChakraLink>
      </HStack>

      {/* Mobile menu (example using VStack) */}

      <Menu display={{ base: "block", md: "none" }} onClick={toggleMenu}>
        <MenuButton
          as={IconButton}
          aria-label="Options"
          icon={<HamburgerIcon />}
          variant="outline"
          display={{ base: "block", md: "none" }}
          onClick={toggleMenu}
        />
        <MenuList>
          <MenuItem>
            <ChakraLink as={ReactRouterLink} to="/tasks">
              Tasks Board
            </ChakraLink>
          </MenuItem>
          <MenuItem>
            <ChakraLink as={ReactRouterLink} to="/jobs">
              Jobs Listing
            </ChakraLink>
          </MenuItem>
          <MenuItem>
            <ChakraLink as={ReactRouterLink} to="/login">
              Login
            </ChakraLink>
          </MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  );
};
