// DetailsScreen.js
import React from 'react';
import { View, Text ,StyleSheet, ScrollView} from 'react-native';

const DetailsScreen = ({ route }) => {
  const { itemId,accidents } = route.params;
  const accident=accidents.find((item)=>item.id=== itemId) 
  
  return (
    <ScrollView>
    <View style={styles.details}>
      <Text style={{color:'white',fontWeight:'bold'}}>Details for ACCIDENTS:</Text>
        <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{accident.type}</Text>
      <Text style={{color:'white',fontWeight:'bold'}}>Location:</Text> 
      <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{accident.location}</Text>
      <Text style={{color:'white',fontWeight:'bold'}}>On: </Text>
        <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{accident.date}</Text>
      <Text style={{color:'white',fontWeight:'bold'}}>Description:</Text>
        <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}> {accident.description}</Text>
      <Text style={{color:'white',fontWeight:'bold'}}>Details for ACCIDENTS: </Text>
        <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{accident.type}</Text>
      <Text style={{color:'white',fontWeight:'bold'}}>Severity: </Text>
        <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{accident.severity}</Text>
      <Text style={{color:'white',fontWeight:'bold'}}>Casualities: </Text>
        <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{accident.casualities}</Text>
      <Text style={{color:'white',fontWeight:'bold'}}>Involved Vehicles:</Text>
      {accident.involvedVehicles.map((vehicle, index) => (
        <View key={index} >
          <Text style={{color:'white',fontWeight:'bold'}}>Vehicle Type:</Text>
            <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}> {vehicle.vehicleType}</Text>
          <Text style={{color:'white',fontWeight:'bold'}}>Make:</Text>
            <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{vehicle.make}</Text>
          <Text style={{color:'white',fontWeight:'bold'}}>Model:</Text>
            <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}> {vehicle.model}</Text>
          <Text style={{color:'white',fontWeight:'bold'}}>Year:</Text>
            <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}> {vehicle.year}</Text>
          <Text style={{color:'white',fontWeight:'bold'}}>License Plate: </Text>
            <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{vehicle.licensePlate}</Text>
        </View>
        
      ))}
      <Text style={{color:'white',fontWeight:'bold',textAlign:'center'}}>WITNESSES</Text>
      {accident.witnesses.map((witness,index)=>{
       return( <View key={index}>
            <Text style={{color:'white',fontWeight:'bold'}}>Name:</Text>
                <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{witness.name}</Text>
            <Text style={{color:'white',fontWeight:'bold'}}>Contact:</Text>
                <Text style={{color:'cyan',textAlign:'center',fontWeight:'bold',padding:10,marginBottom:20}}>{witness.contact}</Text>
        </View>
      )})
       
      }
    </View>
    </ScrollView>
  );
};
const styles=StyleSheet.create({
    details:{
        padding:20,
        backgroundColor:'teal',
        
    }
})

export default DetailsScreen;
