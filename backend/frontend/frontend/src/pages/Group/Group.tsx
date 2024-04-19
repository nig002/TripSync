import "./Group.css";
import React, { useState } from "react";
import { client } from "../Signup/Signup"; // Assuming you can reuse the Axios client setup
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function Group() {
  const [groupName, setGroupName] = useState("");
  const [groupDescription, setGroupDescription] = useState("");

  function submitGroup(e: React.FormEvent) {
    e.preventDefault();
    // Logic to submit group details to your backend
    console.log(groupName, groupDescription);
    // Example POST request using the client from Signup.tsx
    client
      .post("/create-group", {
        name: groupName,
        description: groupDescription,
      })
      .then(function (response: any) {
        console.log(response.data);
        // Handle successful group creation
      })
      .catch(function (error: any) {
        console.error("Group creation error:", error);
      });
  }

  return (
    <div className="group-form">
      <Form onSubmit={submitGroup}>
        <Form.Group className="mb-3" controlId="groupNameÆÆÆÆÆÆÆ">
          <Form.Label>Group Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter group name"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="groupDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Group description"
            value={groupDescription}
            onChange={(e) => setGroupDescription(e.target.value)}
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          Create Group
        </Button>
      </Form>
    </div>
  );
}

export default Group;
