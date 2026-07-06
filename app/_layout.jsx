import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";
//import { ActivityIndicator, View } from "react-native";

export default function RootLayout() {

  const { user, isLoading, setUser } = useAuthStore()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() =>{
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
    });
    return unsubscribe
  }, []);

  //This part automatically changes page based on the user being in or out
  useEffect(()=>{
    if(isLoading) return;
    
    const inAuthGroup = segments[0] === '(tabs)';

    if(!user && inAuthGroup){
      //No user? send them back to register
      router.replace("/signup")
    }else if(user && !inAuthGroup){
      // User found? Push them to home
      router.replace("/(tabs)")
    }
  }, [user, isLoading, segments])

  // if(isLoading){
  //   return(
  //     <View>
  //       <ActivityIndicator size="large" />
  //     </View>
  //   )
  // }

  useEffect(()=>{
    if(isLoading) return;

    const currentSegment = segments[0];
    const isUserLoggedIn = !!user;

    if(!isUserLoggedIn){
      //If they are actually not logged in, the can only see the "signup and index(login) page"
      if(currentSegment === "(tabs)"){
        router.replace("/")
      }
    }else{
      //if they are logged in, they should not see the signup and index(login) page
      if(currentSegment !== "(tabs)"){
        router.replace("/(tabs)")
      }
    }
  }, [user, isLoading, segments])
  return(
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Screen name="index" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  ) 
  

    ;
}
