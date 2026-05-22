import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import { RippleLoader, CirclesRotationScaleLoader } from 'react-native-indicator';
import { SkypeIndicator, BallIndicator } from 'react-native-indicators';

class LoaderScreen extends Component {
	render() {
		const { styleType, text } = this.props;
		const dynamicColor = this.props.themeSchema.dynamicColor;
		return (
			<View style={{...styles.container,backgroundColor: dynamicColor.loaderBackScreenColor,}}>
				<View style={styles.content}>
					{styleType === 1 && <SkypeIndicator color={dynamicColor.loaderIconColor}/>}
					{styleType === 2 && <RippleLoader color={dynamicColor.loaderIconColor} />}
					{styleType === 3 && <BallIndicator color={dynamicColor.loaderIconColor} />}
					<Text style={{color:dynamicColor.loaderTextColor, marginTop: 20 }}>{text}</Text>
				</View>
			</View>
		);
	}
}
const styles = StyleSheet.create({
	container:{
		flex:1,
		position: 'absolute',
		zIndex: 999999,
		width: '100%',
		height: '100%',
		justifyContent: 'center',
		alignItems: 'center',
	},
	content:{
		height:80,
		justifyContent: 'center',
		alignItems: 'center'
	},
});

export default connect(mapStateToProps)(LoaderScreen);