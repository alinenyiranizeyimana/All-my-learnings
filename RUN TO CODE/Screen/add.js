import { Text,View ,TextInput,StyleSheet,Button} from "react-native";
import { useState } from "react";
import { useNavigation } from '@react-navigation/native';

export default function Add(){
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState('');
  const [casuality, setCasuality] = useState('');

  const navigation=useNavigation();
    return(
     <View style={styles.addcontainer}>
        <Text style={styles.add}>ADD ACCIDENT</Text>
       <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Type"
        onChangeText={(value) => setType(value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Location"
        onChangeText={(value) => setLocation(value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Date"
        onChangeText={(value) => setDate(value)}
        
      />
      <TextInput style={styles.input} placeholder="Description" onChangeText={(value) => setDescription(value)}/>
      <TextInput style={styles.input} placeholder="Severity" onChangeText={(value) => setSeverity(value)}/>
      <TextInput style={styles.input} placeholder="Casuality" onChangeText={(value) => setCasuality(value)}/>
      <View style={styles.button}>
      <Button
       title="Submit"
       color='teal' 
       onPress={() =>
        navigation.navigate('home', { 
        type, 
        location, 
        date, 
        description, 
        severity, 
        casuality 
    })
  }
  />
    </View> 
    </View>
    </View>
    )
}
const styles=StyleSheet.create({
    addcontainer:{
      flex:1,
    },
    form:{
       alignItems:'center',
    },
    add:{
    textAlign: 'center',
    marginTop:10,
    padding: 20,
    backgroundColor: 'teal',
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
    },
    input:{
        alignItems:'center',
        borderBottomWidth:2,
        borderBottomColor:'teal',
        width:200,
        marginTop:20,
    },
    button:{
        marginTop:20,
        width:100,
        borderRadius:10,
    }
})