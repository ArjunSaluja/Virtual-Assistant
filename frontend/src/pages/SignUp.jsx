import React, { useContext, useState } from "react"
import bg from "../assets/authBg.png"
import { IoEye, IoEyeOff } from "react-icons/io5"
import { useNavigate } from "react-router-dom"
import { userDataContext } from "../context/UserContext"
import axios from "axios"

function SignUp() {
  const navigate = useNavigate()
  const { serverUrl, setUserData } = useContext(userDataContext)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState("")

  const handleSignUp = async (e) => {
    e.preventDefault()
    setErr("")
    setLoading(true)

    try {
      const res = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { name, email, password },
        { withCredentials: true }
      )

      setUserData(res.data)
      setLoading(false)
      navigate("/customize")

    } catch (error) {
      setLoading(false)
      setUserData(null)

      if (error.response) {
        setErr(error.response.data?.message || "Server error")
      } else if (error.request) {
        setErr("Backend not responding")
      } else {
        setErr("Something went wrong")
      }

      console.error("Signup error:", error)
    }
  }

  return (
    <div
      className="w-full h-screen bg-cover flex justify-center items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        onSubmit={handleSignUp}
        className="w-[90%] max-w-[500px] h-[600px] bg-[#00000080] backdrop-blur
        shadow-xl rounded-xl flex flex-col items-center justify-center
        gap-5 px-6"
      >
        <h1 className="text-white text-3xl font-semibold mb-6">
          Register to <span className="text-blue-400">Virtual Assistant</span>
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          className="w-full h-14 bg-transparent border-2 border-white
          text-white placeholder-gray-300 px-5 rounded-full outline-none"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full h-14 bg-transparent border-2 border-white
          text-white placeholder-gray-300 px-5 rounded-full outline-none"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="w-full h-14 relative border-2 border-white rounded-full">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full h-full bg-transparent text-white
            placeholder-gray-300 px-5 rounded-full outline-none"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {!showPassword ? (
            <IoEye
              className="absolute top-4 right-5 text-white cursor-pointer"
              size={24}
              onClick={() => setShowPassword(true)}
            />
          ) : (
            <IoEyeOff
              className="absolute top-4 right-5 text-white cursor-pointer"
              size={24}
              onClick={() => setShowPassword(false)}
            />
          )}
        </div>

        {err && <p className="text-red-500 text-sm">* {err}</p>}

        <button
          disabled={loading}
          className="w-[160px] h-14 mt-4 bg-white text-black
          rounded-full font-semibold text-lg disabled:opacity-60"
        >
          {loading ? "Loading..." : "Sign Up"}
        </button>

        <p
          className="text-white text-base cursor-pointer mt-3"
          onClick={() => navigate("/signin")}
        >
          Already have an account?{" "}
          <span className="text-blue-400">Sign In</span>
        </p>
      </form>
    </div>
  )
}

export default SignUp
