
import './App.css'
import { useState } from "react";
import InputField from "./InputField.tsx";

const App = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [search, setSearch] = useState('');
  const [bio, setBio] = useState('');
 
  return (
<>
 {/* <div className="relative w-full">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={loading || disabled}
        className={`w-full px-4 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          loading ? 'bg-gray-100 cursor-not-allowed opacity-70' : ''
        }`}
      />
      {loading && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <svg
            className="w-5 h-5 text-gray-500 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
        </div>
      )}
    </div> */}


    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Input Field Component</h1>
          <p className="text-gray-600">A flexible, accessible input component with multiple variants and states</p>
        </div>

     
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Component Showcase</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Default Input */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Default Input</h3>
              <InputField
                label="Email Address"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                helperText="We'll never share your email"
              />
            </div>

            {/* Password Input */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Password Input</h3>
              <InputField
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                helperText="Must be at least 8 characters"
              />
            </div>

            {/* Invalid State */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Invalid State</h3>
              <InputField
                label="Username"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                invalid={true}
                errorMessage="Username is already taken"
              />
            </div>

            {/* Disabled State */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Disabled State</h3>
              <InputField
                label="Disabled Input"
                placeholder="This input is disabled"
                value="Disabled value"
                disabled={true}
              />
            </div>

            {/* Filled Variant */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4 ">Filled Variant</h3>
              <InputField
               
                label="Search"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                variant="filled"
                type="search"
              />
            </div>

            {/* Ghost Variant */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Ghost Variant</h3>
              <InputField
                label="Bio"
                placeholder="Tell us about yourself"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                variant="ghost"
                helperText="Brief description for your profile"
              />
            </div>

            {/* Size Variants */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Small Size</h3>
              <InputField
                label="Small Input"
                placeholder="Small input"
                size="sm"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Large Size</h3>
              <InputField
                label="Large Input"
                placeholder="Large input"
                size="lg"
              />
            </div>
          </div>
        </div>

      
      </div>
    </div>
    </>
  );
};

export default App;
