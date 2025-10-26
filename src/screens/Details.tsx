import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

//navigations
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
// import { Button } from 'react-native/types_generated/index'

type DetailsProps = NativeStackScreenProps<RootStackParamList, 'Details'>

const Details = ({route}: DetailsProps) => {

    const {productId} = route.params
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <View style={styles.container}>
      <Text style={styles.smallText}>Details: {productId}</Text>
      <Button
        title="Go to home"
        // onPress={() => navigation.navigate("Home")}
        onPress={() => navigation.goBack()}

      />
      <Button
        title="Go Back To first screen"
        // onPress={() => navigation.navigate("Home")} // go to the home page
        // onPress={() => navigation.pop(2)}  // pop to screen back
        onPress={() => navigation.popToTop()}  //all values from the stack will end you will go to the first screen (Home Screen)

      />
    </View>
  )
}

export default Details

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