import { useEffect, useState } from "react";
import {
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
} from "react-native";
import Header from "../../components/Header";
import Search from "../../components/Search";
import { useAuthStore } from "../../store/authStore"
import AntDesign from '@expo/vector-icons/AntDesign';
import { Dimensions } from "react-native";


export default function Home() {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const [topFiveMovies, setTopFiveMovies] = useState([]);
  const [topTwentyMovies, setTopTwentyMovies] = useState([])
  const width = Dimensions.get('screen').width


  const getTopFiveMovies = async () => {
    try {
      const response = await fetch(
        "https://www.freetogame.com/api/games?platform=pc",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const result = await response.json();
      if (result.length > 0) {
        setTopFiveMovies(result.slice(0, 10));

      }
    } catch (error) {
      console.log(`there was an error getting the movies ${error}`);
    }
  };

  const getTopTwentyMovies = async () => {
    try {
      const responses = await fetch(
        "https://www.freetogame.com/api/games?platform=pc",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const results = await responses.json();
      if (results.length > 0) {
        setTopTwentyMovies(results.slice(12, 30));

      }
    } catch (error) {
      console.log(`there was an error getting the movies ${error}`);
    }
  };
  useEffect(() => {
    getTopFiveMovies();
   
  },[]);

  useEffect(()=>{
  getTopTwentyMovies();
  }, [])
  return (
    <View style={{width: width}}>
      <Header />
      <View style={{flexDirection: "row", justifyContent: "space-between", backgroundColor: "#242A32", alignItems: "center"}}>
        <Text style={{marginLeft: 20, fontSize: 16, color: "white"}}>Hi {user?.displayName}!</Text>
        <View>
          <TouchableOpacity 
          style={{width: 30, height: 30, borderRadius: "50%", backgroundColor: "white", marginRight: 25, justifyContent: "center", alignItems: "center"}}
          onPress={logout}>
          <AntDesign name="poweroff" size={20} color="red" />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.homepageContainer}>
        <View>
          <Text style={styles.topSearchText}>
            What would you love to watch?
          </Text>
        </View>

        {/* Movie search goes here*/}
        <View>
          <Search />
        </View>

        {/* Top 10 Movies lists goes here*/}
        <View>
          <FlatList
            data={topFiveMovies}
            renderItem={({ item }) => {
              return (
                <View style={{ marginTop: 30, marginLeft: 20 }}>
                  <TouchableOpacity style={{ gap: 20 }}>
                    <Image
                      source={{ uri: item?.thumbnail }}
                      style={{ width: 100, height: 150, borderRadius: 16 }}
                    />
                    <Text style={{width: 100, fontSize: 14, color: "white", fontWeight: "800"}}>
                      {item?.title}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            }}
            horizontal={true}
          />
        </View>

        {/* Top 20 Movies lists goes here*/}
        <View>
          <FlatList
            data={topTwentyMovies}
            renderItem={({ item }) => {
              return (
                <View style={{marginTop: 30, marginLeft: 30, backgroundColor: "#3A3F47", boxShadow: "0px 4px 6px 0px rgba(13, 13, 13, 0.64))", width: 350, borderTopLeftRadius: 16, borderTopRightRadius: 16, height: 360 }}>
                  <TouchableOpacity style={{ gap: 20 }}>
                    <Image source={{ uri: item?.thumbnail }}
                      style={{ width: 350, height: 200, borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
                    />
                    <Text style={{marginLeft: 15, fontSize: 18, color: "white", fontWeight: "800", marginTop: 10}}>
                     Title: {item?.title}
                    </Text>

                    <Text style={{marginLeft: 15, fontSize: 18, color: "white", fontWeight: "800"}}>
                     Genre: {item?.genre}
                    </Text>

                    <Text style={{marginLeft: 15, fontSize: 18, color: "white", fontWeight: "800"}}>
                     Release Date: {item?.release_date}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            }}
          />
        </View>
        <View style={{marginTop: 200}}>
          
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  homepageContainer: {
    backgroundColor: "#242A32",
    width: "100%",
    height: "100%",
  },
  topSearchText: {
    marginTop: 20,
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
    marginLeft: 20,
  },
});
