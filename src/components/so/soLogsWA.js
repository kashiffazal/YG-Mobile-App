import React, { Component } from 'react';
import { StyleSheet, FlatList, Text, View, TouchableOpacity, TouchableHighlight } from 'react-native';

import { SearchBar } from 'react-native-elements';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import HeaderRN from '../common/header';
import axios from 'axios';
import LoaderScreen from '../common/loaderScreen';
import ModalRN from '../common/modal';
import AppServices from '../../services/appServices';
import SOFormPreviewWA from '../so/soFormPreviewWA';
import { SwipeListView } from 'react-native-swipe-list-view';
//import SearchInput, { createFilter } from 'react-native-search-filter';

class SOLogsWA extends Component {
	consgructor() {
		this.state = { loader: false, allowFilter: false, listArr: [], listArrFilter: [], searchTerm: '' }
	}

	componentWillMount() {
		this.setState({ loader: true });
		axios.get(this.props.globalVariables.domainPath + '?a=soLogWA').then((res) => {
			//console.warn(res.data);
			this.setState({ loader: false });
			if (res.data.status) {
				this.setState({ listArr: res.data.data, listArrFilter: res.data.data, allowFilter: true });
			} else {
				AppServices.showMsg('info', 'Info', res.data.error);
				this.props.navigation.goBack();
			}//end if condition
		}).catch((error) => {
			this.setState({ loader: false });
			AppServices.showMsg('danger', 'Error', "Interval Server Error," + error);
			this.props.navigation.goBack();
		});
	} //End componentDidMount

	render() {
		//const filteredEmails = (this.state.allowFilter ? this.state.listArr.filter(createFilter(this.state.searchTerm, KEYS_TO_FILTERS)) : '');
		//console.warn(this.state.allowFilter);
		return (
			<View style={{ backgroundColor: this.props.themeSchema.dynamicColor.screenBackground, height: '100%' }}>

				{this.state.loader ? <LoaderScreen styleType={3} text="Loading list, Please wait..." /> :


					<React.Fragment>
						<HeaderRN title="Sale Order Log" back={() => this.props.navigation.goBack()} />
						<View style={this.styles('container')}>

							<SearchBar
								placeholder="Type Here..."
								lightTheme
								onChangeText={text => this.setState({ listArr: AppServices.filterArray(text, this.state.listArrFilter, ['buyer', 'so_number','item_abbr']), searchTerm: text })}
								autoCorrect={false}
								value={this.state.searchTerm}
								inputStyle={{ fontSize: 12 }}
								inputContainerStyle={{ height: 32, backgroundColor: '#fff' }}
								containerStyle={{ backgroundColor: '#e5e5e5' }}
							/>

							<SwipeListView
								useFlatList
								data={this.state.listArr}
								renderItem={ (data, rowMap) => (
									<TouchableHighlight style={styles.rowFront}>
										<View style={styles.listContainer}>
											<View style={styles.listIconContainer}>
												{data.item.status === 'remain' && <FontAwesome style={{...this.styles('listIcon'),color:'orange'}} name="exclamation-triangle"/>}
												{data.item.status === 'pending' && <FontAwesome style={{...this.styles('listIcon'),color:'#f5c515'}} name="folder-open"/>}

											</View>
											<View style={styles.listContentContainer}>
												<Text numberOfLines={1} style={this.styles('listHeading')}>SO # {data.item.so_number} | WT: {data.item.quantity}(kg)</Text>
												<Text numberOfLines={1} style={this.styles('listContent')}>Date: {data.item.so_date} | Buyer: {data.item.buyer}</Text>
												<Text numberOfLines={1} style={this.styles('listContent')}>Item: {data.item.item_abbr} | Variety: {data.item.variety} | Origin: {data.item.origin}</Text>
												{data.item.po_ref_id != "" && <Text numberOfLines={1} style={this.styles('listContent')}>Cross by PO Number : {data.item.po_number}</Text>}
											</View>
										</View>
									</TouchableHighlight>
								)}
								renderHiddenItem={ (data, rowMap) => (
									<View style={styles.rowBack}>
										<TouchableOpacity style={styles.backBtn}>
											<ModalRN title={`SO # ${data.item.so_number} - Details`}>
											<View>
												<MaterialIcons style={styles.backBtnIcon} name="visibility"/>
												<Text style={styles.backBtnText}>View</Text>
											</View>
											<View>
												<SOFormPreviewWA data={data.item} />
											</View>
											</ModalRN>
										</TouchableOpacity>
										<TouchableOpacity style={[styles.backBtn,styles.backBtnRight]} onPress={() => this.props.navigation.navigate(
											(data.item.po_ref_id ? "POForm" : "SOForm"),
											(data.item.po_ref_id ? {data:data.item,soRef:true} : {data:data.item})
											
										)}>
											<MaterialCommunityIcons style={styles.backBtnIcon} name="file-document-box-multiple"/>
											<Text style={styles.backBtnText}>Form</Text>
										</TouchableOpacity>
									</View>
								)}
								leftOpenValue={75}
								rightOpenValue={-75}
								previewRowKey={'0'}
								previewOpenValue={-40}
								previewOpenDelay={3000}
							/>

						</View>
					</React.Fragment>
				}
			</View>
		)//end return
	} //end render

	styles = (className) => {
		let dynamicColor = this.props.themeSchema.dynamicColor;
		let dynamicPadding = this.props.themeSchema.dynamicPadding;
		let dynamicStyles = {
			container: {
				margin: dynamicPadding.screenContainerPadding,
				flex: 1,
				borderWidth: 0,
				elevation: 5,
				backgroundColor: '#fff'
			},
			listIcon: {
				fontSize: 22,
				color: dynamicColor.iconColor
			},
			listHeading: {
				fontSize: 12,
				fontWeight: 'bold',
				color: dynamicColor.textBlackColor
			},
			listContent: {
				fontSize: 10,
				color: '#49484e',
				flexWrap: 'wrap'
			},
			listIconEnd: {
				fontSize: 22,
				color: dynamicColor.iconColor
			}
		}
		return dynamicStyles[className];
	} //End style

} //End class

const styles = StyleSheet.create({
	listContainer: {
		flex: 1,
		flexDirection: 'row',
		paddingTop: 5,
		paddingBottom: 5,
	},
	listIconContainer: {
		width: '15%',
		alignItems: 'center',
		justifyContent: 'center'
	},
	listContentContainer: {
		width: '85%',
	},


	rowFront: {
		backgroundColor: '#fff',
		borderBottomColor: 'black',
		borderBottomWidth: 1,
		borderBottomColor: '#eeeeee',
	},
	rowBack: {
		alignItems: 'center',
		backgroundColor: '#fff',
		flex: 1,
		flexDirection: 'row',
		justifyContent: 'space-between',
		//paddingLeft: 15,
	},
	backBtn:{
		//borderWidth:1,
		backgroundColor:'#6487d1',
		width:75,
		flex:1,
		alignItems:'center',
		justifyContent:'center',
		position:'absolute',
		bottom: 0,
		top: 0,
	},
	backBtnIcon:{
		color:'#fff',
		fontSize:22
	},
	backBtnRight:{
		backgroundColor:'#efb51a',
		right:0,
	},
	backBtnText:{
		color:'#fff',
		fontSize:11
	},
	




	
});

export default connect(mapStateToProps)(SOLogsWA);