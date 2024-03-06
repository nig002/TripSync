import './Signup.css'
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

const client = axios.create({
  baseURL: "http://127.0.0.1:8000"
})

function App() {
  // Functions to manage user creation/login/etc..
  const [currentUser, setCurrentUser] = useState<boolean | undefined>(undefined);
  const [registrationToggle, setRegistrationToggle] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    client.get("/user")
    .then(function(res: AxiosResponse) {
      setCurrentUser(true);
    })
    .catch(function(error: AxiosError) {
      setCurrentUser(false);
    });
  }, []);

  function update_form_btn() {
    const formBtn = document.getElementById("form_btn")!;
  
    formBtn.innerHTML = registrationToggle ? "Register" : "Log in";
    setRegistrationToggle(!registrationToggle);
  }

  // The following functions handle user registration, login, and logout by sending HTTP requests to the specified API endpoints.
  // This approach enhances security, allowing frontend interactions without granting direct access to the actual pages.

  function submitRegistration(e: React.FormEvent) {
    e.preventDefault();
    client.post(
      "/register",
      {
        email: email,
        username: username,
        password: password
      }
    ).then(function(res: AxiosResponse) {
      client.post(
        "/login",
        {
          email: email,
          password: password
        }
      ).then(function(res: AxiosResponse) {
        setCurrentUser(true);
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
    ).then(function(res: AxiosResponse) {
      setCurrentUser(true);
    });
  }

  function submitLogout(e: React.FormEvent) {
    e.preventDefault();
    client.post(
      "/logout",
      {withCredentials: true}
    ).then(function(res: AxiosResponse) {
      setCurrentUser(false);
    });
  }

  if (currentUser) {
    return (
      <div>
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>Authentication App</Navbar.Brand>
            <Navbar.Toggle />
            <Navbar.Collapse className="justify-content-end">
              <Navbar.Text>
                <form onSubmit={(e) => submitLogout(e)}>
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
              Submit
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
              Submit
            </Button>
          </Form>
        </div>
      )
    }
    </div>
  );
}

export default App
