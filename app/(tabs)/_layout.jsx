import { Tabs } from "expo-router";
import { View, Text } from "react-native";
import Octicons from '@expo/vector-icons/Octicons';
import { useAuthStore } from "../../store/authStore";


export default function TabsLayout() {
    const TabIcons = ({name, focused, color}) => {
        return(
            <View style={{gap: 8}}>
                {focused ? <Octicons style={{paddingTop: 20}} name={name} size={24} color="#0296E5" /> : <Octicons style={{paddingTop: 20}} name={name} size={24} color="#67686D" />}
                { focused ? <View style={{width: 24, height: 5, backgroundColor: "#0296E5", borderRadius: 10}}/> : <View style={{height: 10}}/>}
            </View>
        )
    }
  return(
    <Tabs 
    screenOptions={{
        headerShown: false, 
        tabBarStyle:{position: "absolute", backgroundColor: "#242A32", borderRadius: 30, bottom: 20, borderColor:"#242A32", boxShadow: "0px 4px 6px, 0px #67686D"}
    }}>
      <Tabs.Screen name="index" 
      options={{
        title:"",
        tabBarIcon:(({focused, color})=>{
            return(
                <TabIcons name="home" focused={focused} color={color}/>
            )
        })
        }} />
      <Tabs.Screen name="searchtab" options={{
        title:"",
        tabBarIcon:(({focused, color})=>{
            return(
                <TabIcons name="search" focused={focused} color={color}/>
            )
        })
        }} />
      <Tabs.Screen name="watchlist" options={{
        title:"",
        tabBarIcon:(({focused, color})=>{
            return(
                <TabIcons name="bookmark" focused={focused} color={color}/>
            )
        })
        }} />
    </Tabs>
  ) 
  

    ;
}
