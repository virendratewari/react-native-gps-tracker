import React from "react";
import AuthForm from "../components/AuthForm";
import { useRegisterMutation } from "../store/api/authApi";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";

const SignupScreen = ({ navigation }) => {
  const [register, { isLoading, error }] = useRegisterMutation();

  return (
    <AuthForm
      title="Sign Up for Tracks"
      submitLabel="Sign Up"
      showNameField
      onSubmit={({ name, email, password }) =>
        register({ name, email, password })
      }
      switchText="Already have an account? Sign in instead"
      onSwitchPress={() => navigation.navigate("Signin")}
      isLoading={isLoading}
      errorMessage={getApiErrorMessage(error)}
    />
  );
};

export default SignupScreen;
