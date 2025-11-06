import React, { useEffect, useState } from "react";
import axios from "axios";
import { Text, Flex, Button, Spacer } from "@chakra-ui/react";
import { Link } from "react-router";
export const JobListingHeading = () => {
  const [jobListings, setJobListings] = useState();
  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get(
        "http://localhost:3000/job-listings/published"
      );
      setJobListings(response.data);
    };
    getHomeData();
  }, []);
  console.log(jobListings);
  return (
    <Flex alignItems="center" className="task-page-header">
      <Text as="b" fontSize="5xl">
        Job Listings
      </Text>
      <Spacer />
      <Link to="/login">
        <Button>Create Listing</Button>
      </Link>
    </Flex>
  );
};
