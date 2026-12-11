import React from "react";
import AuthForm from "../components/AuthForm";
import { useAppContext } from "../context/AppContext";

const SignupScreen = ({ navigation }) => {
  const { signUp } = useAppContext();

  return (
    <AuthForm
      title="Sign Up for Tracks"
      submitLabel="Sign Up"
      onSubmit={(email) => signUp(email)}
      switchText="Already have an account? Sign in instead"
      onSwitchPress={() => navigation.navigate("Signin")}
    />
  );
};

export default SignupScreen;
