import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import { AntDesign } from '@expo/vector-icons';

class AccessDenied extends Component {
	render() {
        const dynamicColor = this.props.themeSchema.dynamicColor;
		return(
            <View style={{...styles.container,backgroundColor: dynamicColor.loaderBackScreenColor,}}>
                <AntDesign name="exclamationcircle" style={{...styles.icon,color:dynamicColor.accentColor2}}/>
                <Text style={styles.msg}>Access denied</Text>
                <Text style={styles.desc}>You don't have permission to use this feature</Text>
            </View>
		);
	}
}
const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5FCFF',
        height:'100%',
      },
      icon:{
        color:'#f19b32',
        fontSize:55
      },
      msg: {
        color: '#fff',
        fontSize: 20,
        textAlign: 'center',
        margin: 10,
      },
      desc: {
        textAlign: 'center',
        color: '#fff',
        marginBottom: 5,
      },
});

export default connect(mapStateToProps)(AccessDenied);