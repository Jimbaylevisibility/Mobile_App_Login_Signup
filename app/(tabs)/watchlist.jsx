import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuthStore } from '../../store/authStore'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'expo-status-bar';


const sorryWoman = require("../../assets/images/sorryWoman.png")
const SearchTab = () => {
  const user = useAuthStore((state) => state.user)
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "#242A32"}}>
      <StatusBar style='light'/>
      <View style={{flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#242A32", width: "90%"}}>
        <View style={{marginLeft: 30}}>
          <Image source={sorryWoman} style={{width: 300, height: 300}}/>
        </View>
        <View style={{flexDirection: "row", marginLeft: 30}}>
          <Text style={{textAlign: "center", color: "white", fontSize: 18}}>Sorry <Text style={{color: "tomato", fontSize: 16, fontWeight: "bold"}}>{user?.displayName}</Text>, your WatchList is currently empty</Text>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default SearchTab

const styles = StyleSheet.create({})