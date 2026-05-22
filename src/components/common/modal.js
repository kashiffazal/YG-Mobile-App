import React, { Component } from 'react';
import { StyleSheet, View, Text, TouchableOpacity,ScrollView, TouchableWithoutFeedback } from 'react-native';
import Modal from "react-native-modal";
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import { AntDesign } from '@expo/vector-icons';

class ModalRN extends Component {
	constructor(props) {
		super(props);
		this.state = {
			isModalVisible : false,
		};
	}
	_toggleModal = () =>{
		this.setState({ isModalVisible: !this.state.isModalVisible });
	}

	render() {
		const { buttonText, title } = this.props;
		const dynamicColor = this.props.themeSchema.dynamicColor;
		return (
			<View>
					<TouchableOpacity onPress={this._toggleModal}>
						{buttonText && <Text>{buttonText}</Text>}
						{this.props.children[0]}
					</TouchableOpacity>
				<Modal
					{...this.props}
					isVisible={this.state.isModalVisible}
					onSwipe={this._toggleModal}
					swipeDirection="left"
				>
					<View style={{ flex: 1, backgroundColor: dynamicColor.modalBackgroundColor }}>

						<View style={{...styles.header,backgroundColor:dynamicColor.modalHeaderBackgroundColor}}>
							<View style={{...styles.left,color:dynamicColor.modalHeaderTextColor}}><Text style={{color:dynamicColor.modalHeaderTextColor}}></Text></View>
							<View style={styles.center}><Text style={{fontWeight:'bold',color:dynamicColor.modalHeaderTextColor}}>{title}</Text></View>
							<View style={{...styles.right,color:dynamicColor.modalHeaderTextColor}}>
								<TouchableOpacity onPress={this._toggleModal}>
									<AntDesign style={{color:dynamicColor.modalHeaderTextColor,fontSize:18}} name="closecircleo"/>
								</TouchableOpacity>
							</View>
						</View>
						<ScrollView style={{flex:1,padding:15}}>
							<TouchableOpacity>
								<TouchableWithoutFeedback>
									{this.props.children[1]}
								</TouchableWithoutFeedback>
							</TouchableOpacity>
						</ScrollView>

						
					</View>
				</Modal>
			</View>
		);
	}
}

const styles = StyleSheet.create({
	header:{
		//flex:1,
		flexDirection:'row',
		alignItems: 'center',
		justifyContent: 'center',
		height:40,
		padding:15
	},
	left:{
		width:'10%'
	},
	center:{
		width:'80%',
		alignItems:'center'
	},
	right:{
		width:'10%',
		alignItems:'flex-end'
	}
});

export default connect(mapStateToProps)(ModalRN);