import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Email from "./email";
import Home from "./home";
import Profile from "./profile";
import UserList from "./userList";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Email" component={Email} />
      <Stack.Screen name="UserList" component={UserList} />
      <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
  );
}
