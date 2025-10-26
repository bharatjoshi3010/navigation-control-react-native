import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

//navigations
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'
type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>

const Home = ({navigation}: HomeProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.smallText}>Home Screens</Text>
      <Button
      title='Go TO Details'

    //all three are good but the last one works perfectly
    
    //   onPress={() => navigation.navigate("Details", {
    //     productId: '86'
    //   })}

    //onPress={() => navigation.navigate("Details")}

    onPress={() => navigation.push('Details', {productId: "86"})}
    // onPress={() => navigation.replace('Details', {productId: "86"})} //after this we do not come back from the delete button
      />
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignItems : 'center',
        justifyContent: 'center'
    },
    smallText:{
        color:'black'
    }
})