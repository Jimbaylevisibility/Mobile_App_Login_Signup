import { StyleSheet, Text, View, Pressable, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { Link, router } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { ActivityIndicator } from 'react-native'

const Signup = () => {
  const[fullName, setFullName] = useState("")
  const[email, setEmail] = useState("")
  const[password, setPassword] = useState("")
  const [error, setError] = useState("")
  const register = useAuthStore((state) => state.register)
  const regError = useAuthStore((state) => state.regError)
  const isLoading = useAuthStore((state)=>state.isLoading)

  const handleRegister =() => {
    if(!fullName.trim() || !email.trim() || !password.trim()){
      setError("Please fill in all fields")
      return;
    }
    setError("")
    register(fullName, email, password);
    
  }
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "#242A32" }}>
      <View style={{flex: 1, marginTop: 50, backgroundColor: "#242A32"}}>
        <View style={{justifyContent: "center", alignItems: "center", gap: 10, width: "95%"}}>
          <Text style={styles.signinText}>Sign Up</Text>
          <Text style={styles.mainText}>Welcome to Reloaded!, a place where you can get your best and latest pc games</Text>
          <Text style={[styles.mainText, {marginTop: 20}]}>Please sign up to proceed</Text>
        </View>
        
        <View>
          <TextInput 
          style={[styles.textInputStyle, {fontSize: 16, paddingLeft: 20}]}
          placeholder='Full Name'
          onChangeText={setFullName}
          value={fullName}
          placeholderTextColor={"#b5b5b8"}
          />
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
          secureTextEntry={true}
          onChangeText={setPassword}
          value={password}
          placeholderTextColor={"#b5b5b8"}
          />
        </View>

        {/* Error display goes here*/}
        <View>
          {error ? <Text style={{marginTop: 10, marginLeft: 20, color: "red", fontWeight: "700"}}>{error}</Text> : null}
        </View>
        <View>
          <Pressable
          style={styles.signInButton}
          onPress={handleRegister}
          >
            <Text style={styles.signInText}>Create Account {isLoading ? <ActivityIndicator size='small' color="white" /> : null}</Text>
          </Pressable>
        </View>

        <View>
          
        </View>
        <View>
          <Text style={{marginLeft: 40, marginTop: 15, fontSize: 18, color: "white"}}>Already has an account? <Link style={{color:"#2A4ECA", fontSize: 18 }} href="/"> Log In</Link></Text>
        </View>
      </View>
    </SafeAreaView>
      
  )
}
export default Signup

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
  signInButton: {
    width: "90%",
    height: 60,
    borderRadius: 16,
    backgroundColor: "#2A4ECA",
    marginTop: 30,
    marginLeft: 20,
    justifyContent: "center",
    alignItems:"center"
  },
  signInText: {
    alignItems: "center",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "semi-bold",
    color: "white"
  }
})