import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../api/auth";
import { useAuth } from "../../hooks";
import { commonModalClasses } from "../../utils/theme";
import Container from "../Container";
import CustomLink from "../CustomLink";
import FormContainer from "../form/FormContainer";
import Submit from "../form/Submit";
import Title from "../form/Title";

const validateUserInfo = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  const isValidName = /^[a-zA-Z\s]+$/;
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidPassword = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!name.trim()) errors.name = "Name cannot be empty!";
  else if (!isValidName.test(name)) errors.name = "Invalid name! Only letters and spaces are allowed.";

  if (!email.trim()) errors.email = "Email is required!";
  else if (!isValidEmail.test(email)) errors.email = "Invalid email format!";

  if (!password.trim()) errors.password = "Password cannot be empty!";
  else if (!isValidPassword.test(password)) {
    errors.password = "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.";
  }

  if (password !== confirmPassword) errors.confirmPassword = "Passwords do not match!";

  return errors;
};

export default function Signup() {
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { authInfo } = useAuth();
  const { isLoggedIn } = authInfo;

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setUserInfo({ ...userInfo, [name]: value });
    setErrors((prevErrors) => ({ ...prevErrors, [name]: "" })); // Clear individual field error on change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateUserInfo(userInfo);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const response = await createUser(userInfo);
    if (response.error) {
      if (response.error === "Email already exists") {
        setErrors((prevErrors) => ({ ...prevErrors, email: "Email already exists. Please use a different email." }));
      }
      return;
    }

    navigate("/auth/verification", {
      state: { user: response.user },
      replace: true,
    });
  };

  useEffect(() => {
    if (isLoggedIn) navigate("/");
  }, [isLoggedIn]);

  const { name, email, password, confirmPassword } = userInfo;

  const getBorderColor = (field) => {
    if (errors[field]) return "border-red-500";
    if (userInfo[field] && !errors[field]) return "border-green-500";
    return "border-gray-500"; // Default neutral border color
  };

  return (
    <FormContainer>
      <Container>
        <form onSubmit={handleSubmit} className={commonModalClasses + " w-72 bg-gray-900 p-6 rounded-lg"}>
          <Title className="text-white">Sign up</Title>

          <div className="mb-4">
            <label className="block text-gray-400 mb-1">Name</label>
            <input
              value={name}
              onChange={handleChange}
              name="name"
              placeholder="Tshering Zangmo"
              className={`${getBorderColor("name")} border-2 bg-transparent text-gray-300 placeholder-gray-500 w-full p-2 rounded focus:outline-none`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 mb-1">Email</label>
            <input
              value={email}
              onChange={handleChange}
              name="email"
              placeholder="john@email.com"
              className={`${getBorderColor("email")} border-2 bg-transparent text-gray-300 placeholder-gray-500 w-full p-2 rounded focus:outline-none`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 mb-1">Password</label>
            <input
              value={password}
              onChange={handleChange}
              name="password"
              type="password"
              placeholder="********"
              className={`${getBorderColor("password")} border-2 bg-transparent text-gray-300 placeholder-gray-500 w-full p-2 rounded focus:outline-none`}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 mb-1">Confirm Password</label>
            <input
              value={confirmPassword}
              onChange={handleChange}
              name="confirmPassword"
              type="password"
              placeholder="********"
              className={`${getBorderColor("confirmPassword")} border-2 bg-transparent text-gray-300 placeholder-gray-500 w-full p-2 rounded focus:outline-none`}
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>

          <Submit value="Sign up" className="bg-blue-600 text-white w-full py-2 rounded mt-4" />

          <div className="flex justify-between mt-4 text-sm">
            <CustomLink to="/auth/forget-password" className="text-gray-400">Forget password</CustomLink>
            <CustomLink to="/auth/signin" className="text-gray-400">Sign in</CustomLink>
          </div>
        </form>
      </Container>
    </FormContainer>
  );
}
