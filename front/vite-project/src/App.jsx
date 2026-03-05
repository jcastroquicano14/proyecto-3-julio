import { Route, Routes, useNavigate } from "react-router-dom"
import Home from "./views/Home/Home"
import Login from "./views/Login/Login"
import MisTurnos from "./views/MisTurnos/MisTurnos"
import Register from "./views/Register/Register"
import Styles from "./App.module.css"
import Navbar from "./components/Navbar/Navbar"
import { useContext, useEffect } from "react"
import { UsersContext } from "./contest/UsersContext"

function App() {
    
      const { islogged} = useContext(UsersContext)
        const navigate = useNavigate()

        useEffect(() => {
          if (!islogged && location.pathname !== "/login" && location.pathname !== "/register") {
            navigate("/login")
          }
        }, [islogged])


  return (
      <>  
           {

                        !islogged ?
                          <main className={Styles.main}>
                            <Routes>
                              <Route path="/login" element={<Login  />} />
                              <Route path="/register" element={<Register />} />
                            </Routes>
                       </main>
                        :
                      <>
                          <header>
                            <span> LOGO</span>
                            <Navbar   />
                          </header>
                        <main>
                          <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/misturnos" element={<MisTurnos />} />
                            <Route path="*" element={<NotFound />} />
                          </Routes>
                        </main>
                     </>
           }
     
      </>
    )                       
  }                       



      

export default App
