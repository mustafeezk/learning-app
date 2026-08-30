import { Link } from "expo-router";
import { Text, View } from 'react-native';

const signin = () => {
  return (
    <View>
      <Text>sign-in</Text>
      <Link href="/signup">Create account</Link>
    </View>
  )
}

export default signin
