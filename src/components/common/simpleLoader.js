import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import { RippleLoader, CirclesRotationScaleLoader } from 'react-native-indicator';
import { SkypeIndicator, BallIndicator } from 'react-native-indicators';

class SimpleLoader extends Component {
	render() {
		const { styleType, text, customStyles } = this.props;
		const dynamicColor = this.props.themeSchema.dynamicColor;
		return(
            <View style={{...styles.container,backgroundColor: dynamicColor.loaderBackScreenColor,...customStyles}}>
				{styleType === 1 && <SkypeIndicator color={dynamicColor.loaderIconColor}/>}
				{styleType === 2 && <RippleLoader color={dynamicColor.loaderIconColor} />}
				{styleType === 3 && <BallIndicator color={dynamicColor.loaderIconColor} />}
                <Text style={{color:dynamicColor.loaderTextColor, marginTop: 20 }}>{text}</Text>
            </View>
		);
	}
}
const styles = StyleSheet.create({
	container:{
        backgroundColor:'red',
        alignItems:'center',
        justifyContent:'center'
	},
});

export default connect(mapStateToProps)(SimpleLoader);