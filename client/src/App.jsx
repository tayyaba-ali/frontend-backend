import React from 'react'
import { useRef } from 'react'
import axios from "axios"

const App = () => {
  const name = useRef()
  const email = useRef()
  const password = useRef()


  const loginEmail = useRef()
  const loginPassword = useRef()

  const handleSubmit = async (event) => {
    event.preventDefault()

    const userData = {
      userName: name.current.value,
      userEmail: email.current.value,
      userPassword: password.current.value

    }

    console.log(userData)

    try {
      const response = await axios.post(
        'http://localhost:5000/auth/signup',
        JSON.stringify(userData),
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      const data = response.data;

      console.log(data);

    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }
  const handleLogin = async (event) => {
    event.preventDefault()

    const userData = {

      userEmail: loginEmail.current.value,
      userPassword: loginPassword.current.value

    }

    console.log(userData)

    try {
      const response = await axios.post(
        'http://localhost:5000/auth/login',
        JSON.stringify(userData),
        {
          headers: {
            'Content-Type': 'application/json',
            
          }
        }
      );

      const data = response.data;

      console.log(data);
      localStorage.setItem("token", data?.token)

    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }

  return (
    <div >

      <h1>Signup</h1>
      <div style={{ width: "100%", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <form action="" onSubmit={handleSubmit}>


          <label >
            User Name
            <input type="text" name='' ref={name} />
          </label>

          <br />
          <br />
          <label >
            User Email
            <input type="email" ref={email} />
          </label>
          <br />
          <br />
          <label >
            User password
            <input type="password" ref={password} />
          </label>
          <br />
          <br />

          <button type='submit'>Signup</button>
        </form>
      </div>


      <h1>Login</h1>
      <div style={{ width: "100%", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <form action="" onSubmit={handleLogin}>




          <br />
          <br />
          <label >
            User Email
            <input type="email" ref={loginEmail} />
          </label>
          <br />
          <br />
          <label >
            User password
            <input type="password" ref={loginPassword} />
          </label>
          <br />
          <br />

          <button type='submit'>Login</button>
        </form>
      </div>


    </div>
  )
}

export default App
