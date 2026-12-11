import React from "react";
import AuthForm from "../components/AuthForm";
import { useAppContext } from "../context/AppContext";

const SigninScreen = ({ navigation }) => {
  const { signIn } = useAppContext();

  return (
    <AuthForm
      title="Sign In to Tracks"
      submitLabel="Sign In"
      onSubmit={(email) => signIn(email)}
      switchText="Don't have an account? Sign up instead"
      onSwitchPress={() => navigation.navigate("Signup")}
    />
  );
};

export default SigninScreen;
