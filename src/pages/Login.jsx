import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate();
    const submitHandler = (e) => {
        e.preventDefault();
        console.log("Form Submitted.");
        setEmail("")
        setPassword("")
        // For now, just redirect to dashboard after login
        navigate("/dashboard");
    }


    return (
        <div className="flex min-h-screen">
            {/* Left Section (Form) */}
            <div className="flex flex-col justify-center w-1/2 px-12 bg-white">
                <div className="max-w-md w-full mx-auto">
                    <div className="flex flex-col items-center mb-8">
                        <h2 className="mt-6 text-2xl font-bold">Welcome Back</h2>
                        <p className="text-gray-600">Sign in to your account</p>
                    </div>

                    <form
                        onSubmit={(e) => {
                            submitHandler(e)
                        }}
                        className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block text-sm mb-1">Email address</label>
                            <input
                                value={email}
                                onChange={(e) => {
                                    console.log("CHanging")
                                    setEmail(e.target.value)
                                }
                                }
                                required
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-gray-300"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm mb-1">Password</label>
                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                type="password"
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-gray-300"
                            />
                        </div>

                        {/* Remember me + Forgot password */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" className="rounded" />
                                Remember me
                            </label>
                            <a href="#" className="text-blue-600 hover:underline">
                                Forgot your password?
                            </a>
                        </div>

                        {/* Sign in button */}
                        <button className="w-full py-2 bg-[#200322] text-white rounded-lg hover:bg-[#47074b]">
                            Sign in
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className="flex-1 border-t"></div>
                        <p className="px-3 text-gray-500 text-sm">or continue with</p>
                        <div className="flex-1 border-t"></div>
                    </div>

                    {/* Social Buttons */}
                    <div className="flex gap-4">
                        <button className="flex-1 py-2 border rounded-lg hover:bg-gray-100">
                            Google
                        </button>
                        <button className="flex-1 py-2 border rounded-lg hover:bg-gray-100">
                            GitHub
                        </button>
                    </div>

                    {/* Sign up */}
                    <p className="text-sm text-center mt-6">
                        Don’t have an account?{" "}
                        <a href="#" className="text-blue-600 hover:underline">
                            Sign up
                        </a>
                    </p>
                </div>
            </div>

            {/* Right Section (Info) */}
            <div className="hidden md:flex flex-col justify-center items-center w-1/2 bg-[#200322] text-white relative">
                <div className="max-w-md text-center">
                    <div className="flex flex-col justify-center items-center text-center px-10 text-white">
                        <h2 className="text-4xl font-bold mb-6">Welcome to EM</h2>
                        <p className="text-sl text-gray-300 mb-8">
                            A smarter way to manage employees, assign tasks, and track performance — all in one place.
                        </p>
                        <img src="/teamwork.svg" alt="Teamwork Illustration" className="w-72" />

                    </div>
                </div>
            </div>



        </div >
    );
}


export default Login