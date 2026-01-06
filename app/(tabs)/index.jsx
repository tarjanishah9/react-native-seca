import img from "@/assets/images/imagemain.png";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App(){
  return(
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.text}>Home</Text>
        <Text style={styles.text}>Profile</Text>
        <Text style={styles.text}>Settings</Text>
      </View> {/*  Header*/}
      <View style={styles.content}>
        <ImageBackground source={img} style={styles.image}></ImageBackground>
      {/* <Text style={styles.text}>Content</Text> */}
      </View> {/*  Content*/}

      <View style={styles.footer}>
      <Text style={styles.text}>Footer</Text>
      </View> {/*  Footer*/}
      
    </SafeAreaView>);}
  const styles=StyleSheet.create({
    image:{height:'100%', width:'100%'},
    container:{backgroundColor:'white',
      flex:1,
     
    },
    header:{backgroundColor:'red',flexDirection:'row',height:60},
    content:{flex:1,backgroundColor:'pink'},
    footer:{backgroundColor:'violet',height:60},
    text:{fontSize:20,
      color:'green',
      padding:10,
    }

  });