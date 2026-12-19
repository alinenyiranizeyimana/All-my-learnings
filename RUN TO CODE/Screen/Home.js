import React, { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AntDesign } from '@expo/vector-icons';


export default function Home({route}) {
  const [availableStatus, setAvailableStatus] = useState([]);
  
  
    if (route.params) {
      const { type, location, date, description, severity, casuality } = route.params;
      const newData = { type, location, date, description, severity, casuality };
    console.log(newData);
      fetch("https://qnaline.github.io/Hosting_firsttime/Database.json", {
        method: 'POST',
         headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newData),
        })
        .then(response => {
          // Handle the response here
          // For example, check response status and process accordingly
          if (response.ok) {
            // Request was successful (status code is in the range 200-299)
            // Handle the success
          } else {
            // Request failed (status code is not in the range 200-299)
            // Handle the error
          }
        })
        .catch(error => {
          // Handle any network-related errors or exceptions here
          console.error('Error:', error);
        });
      }
  useEffect(() => {
    let url = "https://qnaline.github.io/Hosting_firsttime/Database.json";

    fetch(url,{
      method:'GET'
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => {
        setAvailableStatus(data.accidents); // Set accidents data in state
      })
      .catch((error) => {
        console.error('Fetch error:', error);
      });
  }, []);

  const navigation = useNavigation();

  const navigationToDetails=(itemId)=>{
    navigation.navigate('Details',{itemId,accidents: availableStatus })
  }
  const navigationToAddScreen=()=>{
    navigation.navigate('add');
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title_acc}>ACCIDENT PREVENTION</Text>
      <TouchableOpacity  onPress={navigationToAddScreen} >
      <Text style={styles.add} >Add</Text>
      </TouchableOpacity>
       <FlatList
        keyExtractor={(item) => item.id.toString()} 
        data={availableStatus} 
        renderItem={({ item }) => ( 
       
        <View  style={styles.itemcontainer} >
            <View style={styles.item}>
              <Text style={styles.itemstyle}>{item.type}</Text>
              <TouchableOpacity style={styles.icon}>
             <AntDesign name="delete" size={24} color="white" />
             </TouchableOpacity>
            </View>
            <Text onPress={()=>navigationToDetails(item.id)} style={styles.navigated}>View more</Text>
        </View>
          
        )}
      />
        
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
    add: {
     backgroundColor:'gray',
     borderRadius:10,
     width:100,
     textAlign:'center',
     color:'white',
     padding:5,
    fontSize:20,
    marginTop:5,
    marginHorizontal:270.7,
    marginBottom:20
  },
  title_acc: {
    textAlign: 'center',
    marginTop:10,
    padding: 20,
    backgroundColor: 'teal',
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
  },
  item: {
    marginHorizontal:5,
    padding: 2,
    borderRadius:10,
    flexDirection:'row',
    margin:18,
    paddingHorizontal:10,
    backgroundColor:'#915F6D',
    width:200,
    
  },
  itemstyle:{
    color:'white',
    padding:2,
    paddingHorizontal:20,
    fontSize:18
  },
 
  itemcontainer:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 50,
   

  },
  navigated:{
    backgroundColor: 'teal',
    color:'white',
    fontSize:15,
    borderRadius:15,
    marginLeft:5,
    padding:10,
  },
  icon:{
    marginLeft:7,
  }
});
