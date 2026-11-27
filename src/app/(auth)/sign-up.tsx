import { Link } from "expo-router";
import { Text, View } from "react-native";

const SignUp = () => {
  return (
    <View>
      <Text>Sign up</Text>

      <Link href="/(auth)/sign-in">SignIn</Link>
    </View>
  );
};

export default SignUp;
