import React from "react";
import AuthForm from "../components/AuthForm";
import { useLoginMutation } from "../store/api/authApi";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";

const SigninScreen = ({ navigation }) => {
  const [login, { isLoading, error }] = useLoginMutation();

  return (
    <AuthForm
      title="Sign In to Tracks"
      submitLabel="Sign In"
      onSubmit={({ email, password }) => login({ email, password })}
      switchText="Don't have an account? Sign up instead"
      onSwitchPress={() => navigation.navigate("Signup")}
      isLoading={isLoading}
      errorMessage={getApiErrorMessage(error)}
    />
  );
};

export default SigninScreen;
