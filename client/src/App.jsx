import React from 'react'

const App = () => {


  
  return (
    <div >


      <div style={{ width: "100%", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <form action="" onSubmit={handleSubmit}>


          <label >
            User Name
            <input type="text" />
          </label>

          <br />
          <br />
          <label >
            User Email
            <input type="email" />
          </label>
          <br />
          <br />
          <label >
            User password
            <input type="password" />
          </label>
          <br />
          <br />

          <button type='submit'>Signup</button>
        </form>
      </div>
    </div>
  )
}

export default App
