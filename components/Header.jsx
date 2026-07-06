import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Header = () => {
  return (
    <SafeAreaView style={{width: "auto", height: 50, backgroundColor: "#242A32", marginBottom: 40}}>
        <View style={styles.safeAreaContainer}>
            <Text style={styles.headerTextStyle}>RELOADED!</Text>
        </View>
    </SafeAreaView>
  )
}

export default Header

const styles = StyleSheet.create({
    safeAreaContainer:{
        width: "auto", 
        height: 70,
        backgroundColor: "#242A32"
        
    },
    headerTextStyle: {
        color: "rgb(175, 108, 0)",
        fontSize: 20,
        fontWeight: "700",
        fontStyle: "italic",
        marginTop: 30,
        marginLeft: 20
    }
})