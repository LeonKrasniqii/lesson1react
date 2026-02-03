import React from 'react';
import { StyleSheet } from 'react-native';
import{Text,StyleSheet,View} from 'react-native-web';

const MainScreen = () => {
    return <View style={styles.container}>
        <Text style={styles.textStyles}>This is Main Screen</Text>
    </View>

    
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#fff'

    },
    textStyles:{
        fontSize:50,
    }
});
export default MainScreen;