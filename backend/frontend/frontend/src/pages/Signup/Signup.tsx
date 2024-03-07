import './Signup.css'
import { useUser } from "../../utils/user_context";
import 'vite/modulepreload-polyfill'
import React from 'react'
import { useState, useEffect } from 'react'
import axios, { AxiosError } from 'axios'
import { AxiosResponse } from 'axios';
import Container from 'react-bootstrap/Container'
import Navbar from 'react-bootstrap/Navbar'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'

axios.defaults.xsrfCookieName = 'csrftoken'
axios.defaults.xsrfHeaderName = 'X-CSRFToken'
axios.defaults.withCredentials = true;

export const client = axios.create({
  baseURL: "http://127.0.0.1:8000"
})
export const submitLogout = async (setAuthenticated: React.Dispatch<React.SetStateAction<boolean>>) => {
  try {
    await client.post("/logout", { withCredentials: true });
    setAuthenticated(false);
  } catch (error) {
    console.error('Logout error:', error);
  }
};

function App() {
  const { isAuthenticated, setAuthenticated } = useUser();
  const [registrationToggle, setRegistrationToggle] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');

  useEffect(() => {
    client.get("/user")
      .then(function (res: AxiosResponse) {
        setAuthenticated(true);
      })
      .catch(function (error: AxiosError) {
        setAuthenticated(false);
      });
  }, [setAuthenticated]);

  function update_form_btn() {
    const formBtn = document.getElementById("form_btn")!;
    formBtn.innerHTML = registrationToggle ? "Register" : "Log in";
    setRegistrationToggle(!registrationToggle);
  }

  function submitRegistration(e: React.FormEvent) {
    e.preventDefault();
    client.post(
      "/register",
      {
        email: email,
        username: username,
        password: password
      }
    ).then(function (res: AxiosResponse) {
      client.post(
        "/login",
        {
          email: email,
          password: password
        }
      ).then(function (res: AxiosResponse) {
        setAuthenticated(true);
      });
    });
  }

  function submitLogin(e: React.FormEvent) {
    e.preventDefault();
    client.post(
      "/login",
      {
        email: email,
        password: password
      }
    ).then(function (res: AxiosResponse) {
      setAuthenticated(true);
    });
  }


  if (isAuthenticated) {
    return (
      <div>
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>Authentication App</Navbar.Brand>
            <Navbar.Toggle />
            <Navbar.Collapse className="justify-content-end">
              <Navbar.Text>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  submitLogout(setAuthenticated);
                }}>
                  <Button type="submit" variant="light">Log out</Button>
                </form>
              </Navbar.Text>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <div className="center">
          <h2>You're logged in!</h2>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>Authentication App</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Navbar.Text>
              <Button id="form_btn" onClick={update_form_btn} variant="light">Register</Button>
            </Navbar.Text>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {
        registrationToggle ? (
          <div className="center">
            <Form onSubmit={(e) => submitRegistration(e)}>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter email" value={email} onChange={e => setEmail(e.target.value)} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicUsername">
                <Form.Label>Username</Form.Label>
                <Form.Control type="text" placeholder="Enter username" value={username} onChange={e => setUsername(e.target.value)} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
              </Form.Group>
              <Button variant="primary" type="submit">
                Register
              </Button>
            </Form>
          </div>
        ) : (
          <div className="center">
            <Form onSubmit={(e) => submitLogin(e)}>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter email" value={email} onChange={e => setEmail(e.target.value)} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
              </Form.Group>
              <Button variant="primary" type="submit">
                Log in
              </Button>
            </Form>
          </div>
        )
      }
    </div>
  );
}

export default App;