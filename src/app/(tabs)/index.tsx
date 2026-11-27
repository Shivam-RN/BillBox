import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";

import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-xl font-bold text-success">React Native</Text>

      <Link
        href="/(auth)/sign-in"
        className="mt-4 rounded-2xl bg-primary text-white p-4"
      >
        SignIn
      </Link>

      <Link
        href="/(auth)/sign-up"
        className="mt-4 rounded-2xl bg-primary text-white p-4"
      >
        SignUp
      </Link>

      <Link
        href={{
          pathname: "/subscriptions/[id]",
          params: { id: "claude" },
        }}
      >
        Claude Subscription
      </Link>
      <Link
        href={{
          pathname: "/subscriptions/[id]",
          params: { id: "spotify" },
        }}
      >
        Spotify Subscription
      </Link>
    </SafeAreaView>
  );
}
