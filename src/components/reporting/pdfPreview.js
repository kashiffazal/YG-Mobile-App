import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button } from 'native-base';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import HeaderRN from '../common/header';

import PDFReader from 'rn-pdf-reader-js';
import { Constants } from 'expo';

class PDFPreview extends Component {
	render() {
		return (
			<View style={this.styles('container')}>
				{/* <HeaderRN title="Reports" back={() => this.props.navigation.goBack()} /> */}
				<PDFReader source={{
					//uri: 'http://www.africau.edu/images/default/sample.pdf',
					uri: this.props.globalVariables.reportURL
				}}/> 
			</View>
		);//End return
	}//End render

	styles = (className) => {
		let dynamicColor = this.props.themeSchema.dynamicColor;
		let dynamicPadding = this.props.themeSchema.dynamicPadding;
		let dynamicStyles = {
			container: {
				flex: 1,
				backgroundColor: dynamicColor.screenBackground,
				paddingTop:-15,
			},
			content: {
				padding: dynamicPadding.screenContainerPadding,
			},
			reportHeaderIcon: {
				fontSize: 55,
				color: dynamicColor.iconColor,
			},
		}
		return dynamicStyles[className];
	}//End style

}//End class


const styles = StyleSheet.create({
	pdfContainer: {
		flex: 1,
		//paddingTop: Constants.statusBarHeight,
		backgroundColor: '#ecf0f1',
		//borderWidth: 5
	}
});




export default connect(mapStateToProps)(PDFPreview);