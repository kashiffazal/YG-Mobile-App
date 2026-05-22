import React, { Component } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Button } from 'native-base';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import HeaderRN from '../common/header';

class Form extends Component {
	render() {
		return (
			<View style={this.styles('container')}>
				<HeaderRN title="Forms" openDrawer={() => this.props.navigation.openDrawer()} />
				<ScrollView>
					<View style={this.styles('content')}>

						<View style={{ ...styles.reportContainer, marginTop: 0 }}>
							<View style={styles.reportHeaderContainer}>
								<View style={styles.reportHeading}>
									<View style={styles.reportHeaderIconContainer}><MaterialCommunityIcons style={this.styles('reportHeaderIcon')} name="arrow-down-bold-circle-outline" /></View>
									<View style={styles.reportHeaderTextContainer}>
										<Text style={styles.reportHeaderText}>Purchase Order</Text>
										<Text style={{ ...styles.reportHeaderText, fontSize: 14 }}>(Weight Receive)</Text>
									</View>
								</View>
								<Text style={styles.reportHeaderContent}>You can add new 'receive transaction' by tabbing 'PO Receive' button, or receive history can be seen by tabbing Logs button.</Text>
							</View>
							<View style={styles.historyFooterContainer}>
								<Button onPress={() => this.props.navigation.navigate('POLogsWA')} style={styles.historyFooterContent}>
									<MaterialCommunityIcons style={styles.logBtnIcon} name="file-document-box-multiple-outline" />
									<Text style={styles.logBtnTitle}>PO Receive</Text>
								</Button>
								<Button onPress={() => this.props.navigation.navigate('POLogsMA')} style={{ ...styles.historyFooterContent, marginRight: 0 }}>
									<MaterialCommunityIcons style={styles.logBtnIcon} name="history" />
									<Text style={styles.logBtnTitle}>PO Receive Log</Text>
								</Button>
							</View>
						</View>

						<View style={{ ...styles.reportContainer}}>
							<View style={styles.reportHeaderContainer}>
								<View style={styles.reportHeading}>
									<View style={styles.reportHeaderIconContainer}><MaterialCommunityIcons style={this.styles('reportHeaderIcon')} name="arrow-up-bold-circle-outline" /></View>
									<View style={styles.reportHeaderTextContainer}>
										<Text style={styles.reportHeaderText}>Sale Order</Text>
										<Text style={{ ...styles.reportHeaderText, fontSize: 14 }}>(Weight Delivery)</Text>
									</View>
								</View>
								<Text style={styles.reportHeaderContent}>You can add new 'delivery transaction' by tabbing 'SO Delivery' button, or delivery history can be seen by touching Logs button.</Text>
							</View>
							<View style={styles.historyFooterContainer}>
								<Button onPress={() => this.props.navigation.navigate('SOLogsWA')} style={styles.historyFooterContent}>
									<MaterialCommunityIcons style={styles.logBtnIcon} name="file-document-box-multiple-outline" />
									<Text style={styles.logBtnTitle}>SO Delivery</Text>
								</Button>
								<Button onPress={() => this.props.navigation.navigate('SOLogsMA')} style={{ ...styles.historyFooterContent, marginRight: 0 }}>
									<MaterialCommunityIcons style={styles.logBtnIcon} name="history" />
									<Text style={styles.logBtnTitle}>SO Delivery Log</Text>
								</Button>
							</View>
						</View>

						<View style={{ ...styles.reportContainer}}>
							<View style={styles.reportHeaderContainer}>
								<View style={styles.reportHeading}>
									<View style={styles.reportHeaderIconContainer}><MaterialIcons style={this.styles('reportHeaderIcon')} name="monetization-on" /></View>
									<View style={styles.reportHeaderTextContainer}>
										<Text style={styles.reportHeaderText}>Expenses</Text>
										<Text style={{ ...styles.reportHeaderText, fontSize: 14 }}>(Lot / PO Expense)</Text>
									</View>
								</View>
								<Text style={styles.reportHeaderContent}>You can add expenses by tabbing Form button, or history logs of previous transaction can be seen by tabbing Logs button.</Text>
							</View>
							<View style={styles.historyFooterContainer}>
								<Button onPress={() => this.props.navigation.navigate('EXForm')} style={styles.historyFooterContent}>
									<MaterialCommunityIcons style={styles.logBtnIcon} name="file-document-box-multiple-outline" />
									<Text style={styles.logBtnTitle}>Form</Text>
								</Button>
								<Button onPress={() => this.props.navigation.navigate('EXLogs')} style={{ ...styles.historyFooterContent, marginRight: 0 }}>
									<MaterialCommunityIcons style={styles.logBtnIcon} name="history" />
									<Text style={styles.logBtnTitle}>Logs</Text>
								</Button>
							</View>
						</View>
					
						<View style={{ ...styles.reportContainer}}>
							<View style={styles.reportHeaderContainer}>
								<View style={styles.reportHeading}>
									<View style={styles.reportHeaderIconContainer}><MaterialCommunityIcons style={this.styles('reportHeaderIcon')} name="arrow-collapse-vertical" /></View>
									<View style={styles.reportHeaderTextContainer}>
										<Text style={styles.reportHeaderText}>Adjustment</Text>
										<Text style={{ ...styles.reportHeaderText, fontSize: 14 }}>(Weight Adjustment)</Text>
									</View>
								</View>
								<Text style={styles.reportHeaderContent}>You can add new 'receive transaction' by touching Form button, or history logs of receive transaction can be seen by touching Logs button.</Text>
							</View>
							<View style={styles.historyFooterContainer}>
								<Button onPress={() => this.props.navigation.navigate('ADForm')} style={styles.historyFooterContent}>
									<MaterialCommunityIcons style={styles.logBtnIcon} name="file-document-box-multiple-outline" />
									<Text style={styles.logBtnTitle}>Form</Text>
								</Button>
								<Button onPress={() => this.props.navigation.navigate('ADLogs')} style={{ ...styles.historyFooterContent, marginRight: 0 }}>
									<MaterialCommunityIcons style={styles.logBtnIcon} name="history" />
									<Text style={styles.logBtnTitle}>Logs</Text>
								</Button>
							</View>
						</View>

					</View>{/* End content*/}
				</ScrollView>
			</View>
		);//End return
	}//End render

	styles = (className) => {
		let dynamicColor = this.props.themeSchema.dynamicColor;
		let dynamicPadding = this.props.themeSchema.dynamicPadding;
		let dynamicStyles = {
			container: {
				flex: 1,
				backgroundColor: dynamicColor.screenBackground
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
	reportContainer: {
		backgroundColor: '#fff',
		elevation: 10,
		borderRadius: 5,
		marginTop: 15,
	},
	reportHeaderContainer: {
		padding: 20,
		paddingTop:10,
		paddingBottom:10,
		//borderWidth:1,
		//flexDirection: 'row'
	},
	reportHeading: {
		flexDirection: 'row',
		paddingBottom: 10
	},
	reportHeaderIconContainer: {
		//flex: 1,
		//borderWidth:1,
		//width: '20%',
		//alignItems: 'flex-end',
		justifyContent: 'center',
		paddingRight: 10
	},
	reportHeaderTextContainer: {
		//borderWidth:1,
		justifyContent: 'center',
		width: '80%',
	},
	reportHeaderText: {
		fontSize: 18,
		color: '#49484e',
		fontWeight: 'bold',
	},
	reportHeaderContent: {
		fontSize: 14,
		color: '#a1a1a1'
	},
	historyFooterContainer: {
		flexDirection: 'row',
		backgroundColor: '#f9f9fc',
		padding: 15,
		paddingTop: 15,
		paddingBottom: 15,
		borderTopWidth: 1,
		borderTopColor: '#afafaf',
		borderBottomRightRadius:5,
		borderBottomLeftRadius:5,
	},
	historyFooterContent: {
		backgroundColor: '#fefefe',
		flex: 1,
		marginRight: 15,
		alignItems: 'center',
		justifyContent: 'center',
		flexDirection: 'column',
		borderRadius: 5,
		elevation: 5,
		paddingLeft: 0,
		paddingRight: 0,
		height: 80,
	},
	logBtnIcon: {
		fontSize: 30,
		color: '#6487d1',
		paddingBottom: 5
	},
	logBtnTitle: {
		fontSize: 12,
		color: '#2c2c2c',
		paddingLeft: 0,
		paddingRight: 0,

	},
	// historyFooterHeading: {
	// 	fontSize: 12,
	// 	fontWeight: 'bold',
	// 	color: '#a1a1a1'
	// },
	// historyFooterText: {
	// 	fontSize: 18,
	// 	color: '#49484e',
	// 	fontWeight: 'bold'
	// },


});




export default connect(mapStateToProps)(Form);