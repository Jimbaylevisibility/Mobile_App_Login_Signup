import { StyleSheet, Text, View, Pressable, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { Link, router } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { useAuthStore } from "../store/authStore"
import { Dimensions } from "react-native";

const Index = () => {
  const[email, setEmail] = useState("")
  const[password, setPassword] = useState("")
  const [error, setError] = useState("")
  const width = Dimensions.get('screen').width

  const login = useAuthStore((state) => state.login)

  const handleLogin =() => {
    if(!email.trim() || !password.trim()){
      setError("Please fill in all fields")
      return;
    }
    setError("")
    login(email, password);
  }
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "#242A32", width: width }}>
      <View style={{flex: 1, marginTop: 50, backgroundColor: "#242A32", width: width}}>
        <View style={{justifyContent: "center", alignItems: "center", gap: 10, width: "95%"}}>
          <Text style={styles.signinText}>Sign In</Text>
          <Text style={styles.mainText}>Welcome to Reloaded!, a place where you can get your best and latest pc games</Text>
          <Text style={[styles.mainText, {marginTop: 20}]}>Please provide your login credentials to explore</Text>
        </View>
        <View>
          <TextInput 
          style={[styles.textInputStyle, {fontSize: 16, paddingLeft: 20}]}
          placeholder='Email Address'
          keyboardType='email-address'
          onChangeText={setEmail}
          value={email}
          placeholderTextColor={"#b5b5b8"}
          />
        </View>

        <View>
          <TextInput 
          style={[styles.textInputStyle, {fontSize: 16, paddingLeft: 20}]}
          placeholder='Password'
          keyboardType='password'
          onChangeText={setPassword}
          value={password}
          secureTextEntry={true}
          placeholderTextColor={"#b5b5b8"}
          />
        </View>
        <View>
          <Link style={styles.forgotPasswordStyle} href="">Forgot Password?</Link>
        </View>

        {/* Error display goes here*/}
        <View>
          {error ? <Text style={{marginTop: 10, marginLeft: 20, color: "red", fontWeight: "700"}}>{error}</Text> : null}
        </View>

        <View>
          <TouchableOpacity
          style={styles.signInButton}
          onPress={handleLogin}
          >
            <Text style={styles.signInText}>Log In</Text>
          </TouchableOpacity>
        </View>
        <View>
          <Text style={{marginLeft: 40, marginTop: 15, fontSize: 18, color: "white"}}>Don't have account? <Link style={{color:"#2A4ECA", fontSize: 18 }} href="./signup"> Sign Up</Link></Text>
        </View>
      </View>
    </SafeAreaView>
      
  )
}

export default Index

const styles = StyleSheet.create({
  signinText: {
    fontSize: 25, 
    fontWeight: "bold", 
    color: "#2A4ECA"
  },
  mainText:{
    fontSize: 18,
    fontWeight: "semi-bold", 
    color: "#ffffff",
    textAlign: "center",
    marginLeft: 20
  },
  textInputStyle: {
    width: "90%",
    height: 60,
    borderRadius: 16,
    backgroundColor: "#3A3F47",
    marginLeft: 20,
    marginTop: 30,
    color: "white"
  },
  forgotPasswordStyle: {
    alignSelf: "flex-end",
    marginTop: 15,
    marginRight: 30,
    color: "#2A4ECA",
    fontSize: 16
  },
  signInButton: {
    width: "90%",
    height: 60,
    borderRadius: 16,
    backgroundColor: "#2A4ECA",
    marginTop: 30,
    marginLeft: 20,
    justifyContent: "center"
  },
  signInText: {
    alignItems: "center",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "semi-bold",
    color: "white"
  }
})