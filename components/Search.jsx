import { StyleSheet, TextInput, View, Image } from 'react-native'
import React from 'react'

const SearchIcon = require("../assets/images/Search.png")
const Search = () => {
  return (
    <View style={styles.searchContainer}>
        <TextInput 
        style={{marginLeft: 20, fontSize: 16, color: "#67686D"}}
        placeholder='Search'
        placeholderTextColor="#67686D"
        />
        <Image source={SearchIcon} style={styles.searchIcon}/>
    </View>
  )
}

export default Search

const styles = StyleSheet.create({
    searchIcon: {
        width: 24,
        height: 24,
        marginRight: 10
    },
    searchContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#3A3F47",
        width: "90%",
        height: 50,
        borderRadius: 20,
        marginLeft: 20,
        marginTop: 30
    }
})