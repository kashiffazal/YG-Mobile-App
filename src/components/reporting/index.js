import React, { Component } from 'react';
import { Text, View, KeyboardAvoidingView, Image, ScrollView } from 'react-native';
import { Button } from 'native-base';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import mapDispatchToState from '../../store/action';
import { InputRN, DatePickerRN, SelectBoxRN } from '../formComponents/formElements1'
import axios from 'axios';
import LoaderScreen from '../common/loaderScreen';
import SimpleLoader from '../common/simpleLoader';
import AppServices from '../../services/appServices';
import AccessDenied from '../common/accessDenied';
//import { showMessage, hideMessage } from "react-native-flash-message";



class Reporting extends Component {
	state = {
		loader: false,
		showForm: false,
		genetare:false,
		formListData: []
	}

	_generateReport = (values) => {
		//alert('ss');
		//console.warn(values);
		this.setState({loader:true});
		values.user_ref_id = this.props.globalVariables.userData.id;
		let postData = {'data' : values};
		axios.post(this.props.globalVariables.domainPath+'?a=reportGenerate',postData).then((res) => {
			//console.warn(res.data);
			this.props.changeStateToReducer('reportURL',this.props.globalVariables.reportPath+res.data.fileName);
			this.setState({loader:false,genetare:true},() => {
				this.props.navigation.navigate('PDFPreview');
			});
		}).catch((error) => {
			this.setState({loader:false});
			AppServices.showMsg('danger', 'Error', "Interval Server Error," + error);
		});		
	}//End function


	componentWillMount() {
		//alert('asdf');
		axios.get(this.props.globalVariables.domainPath + '?a=reportDetails').then((res) => {
			//console.warn(res.data);
			if (res.data.status) {
				this.setState({ formListData: res.data.data }, () => {
					this.setState({ showForm: true });
				});
			} else {
				AppServices.showMsg('danger', 'Error', res.data.error);
				this.props.navigation.goBack();
			}//End if condition

		}).catch((error) => {
			AppServices.showMsg('danger', 'Error', "Interval Server Error," + error);
			this.props.navigation.goBack();
		})
	}//End componentWillMount

	render() {
		return (


			<View style={this.styles('container')}>
				{this.props.globalVariables.userData.role === 'admin' ? 
					<React.Fragment>
						{this.state.loader && <LoaderScreen styleType={2} text="Please wait..." />}
						<View style={this.styles('imageContainer')}>
							<Image style={this.styles('bgImage')} source={require('../../../assets/images/bg-form-img.jpg')} />
						</View>

						<View style={{ ...this.styles('content'), borderWidth: 0 }}>
					

						<View style={this.styles('backBtnContainer')}>
							{/* <Button rounded style={this.styles('backBtn')} onPress={() => this.props.navigation.goBack()}>
								<MaterialCommunityIcons style={this.styles('backBtnIcon')} name="arrow-left" />
							</Button> */}
						</View>

						<View style={this.styles('headingContainer')}>
							<Text style={{ ...this.styles('heading'), fontSize: 30 }}>REPORT</Text>
							<Text style={{ ...this.styles('heading'), fontSize: 25 }}>CUSTOMIZATION</Text>
						</View>

						<ScrollView style={{ borderWidth: 0, elevation: 10 }}>
							<KeyboardAvoidingView behavior="padding" enabled>
								<View style={this.styles('formContainer')}>
									{this.state.showForm ?
										<Formik
										initialValues={{
											type: '',
											status: '',
											item_ref_id: '',
											origin_ref_id: '',
											godown_ref_id: '',
											expenseType: '',
											lot_number: '',
											po_number: '',
											adjustmentType: '',
											adjustmentLotNumber: '',
											dateFrom: '',
											dateTo: '',
										}}
										onSubmit={this._generateReport}
										render={({ values, handleSubmit, setFieldValue, errors, touched, setFieldTouched }) => (
											<React.Fragment>
												<SelectBoxRN
													label="Type"
													placeholder="Select type"
													value={values.type}
													onTouch={setFieldTouched}
													onChange={setFieldValue}
													name="type"
													error={touched.type && errors.type}
													search={false}
													searchPlaceholder="Filter"
													options={[
														{ label: 'PO', key: 'PO' },
														{ label: 'SO', key: 'SO' },
														{ label: 'Item', key: 'Item' },
														{ label: 'Expenses', key: 'Expenses' },
														{ label: 'Adjustment', key: 'Adjustment' },
													]}
												/>
												{(values.type === 'PO' || values.type === 'SO') && 
													<SelectBoxRN
														label="Status"
														placeholder="Select status"
														value={values.status}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="status"
														error={touched.status && errors.status}
														search={false}
														searchPlaceholder="Filter"
														options={[
															{ label: 'All', key: 'All' },
															{ label: 'Pending', key: 'pending' },
															{ label: 'Remaining', key: 'remain' },
															{ label: 'Received', key: 'received' },
														]}
													/>
												}
												{values.type === 'Item' && 
													<React.Fragment>
													<SelectBoxRN
														label="Item"
														placeholder="Select item"
														value={values.item_ref_id}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="item_ref_id"
														error={touched.item_ref_id && errors.item_ref_id}
														search={false}
														searchPlaceholder="Filter"
														options={this.state.formListData.item.item_list}
													/>
													<SelectBoxRN
														label="Origin"
														placeholder="Select origin"
														value={values.origin_ref_id}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="origin_ref_id"
														error={touched.origin_ref_id && errors.origin_ref_id}
														search={false}
														searchPlaceholder="Filter"
														options={this.state.formListData.item.origin_list}
													/>
													<SelectBoxRN
														label="Godown"
														placeholder="Select godown"
														value={values.godown_ref_id}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="godown_ref_id"
														error={touched.godown_ref_id && errors.godown_ref_id}
														search={false}
														searchPlaceholder="Filter"
														options={this.state.formListData.item.godown_list}
													/>
													</React.Fragment>
												}
												{values.type === 'Expenses' && 
													<React.Fragment>
													<SelectBoxRN
														label="Expense Type"
														placeholder="Select godown"
														value={values.expenseType}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="expenseType"
														error={touched.expenseType && errors.expenseType}
														search={false}
														searchPlaceholder="Filter"
														options={[
															{ key: 'Lot', label: 'Lot' },
															{ key: 'PO', label: 'PO' }
														]}
													/>
													{values.expenseType === 'Lot' && 
														<SelectBoxRN
															label="Lot Number"
															placeholder="Select lot number"
															value={values.lotPONumberId}
															onTouch={setFieldTouched}
															onChange={setFieldValue}
															name="lotPONumberId"
															error={touched.lotPONumberId && errors.lotPONumberId}
															search={false}
															searchPlaceholder="Filter"
															options={this.state.formListData.lot}
														/>
													}
													{values.expenseType === 'PO' && 
														<SelectBoxRN
															label="PO Number"
															placeholder="Select po number"
															value={values.po_number}
															onTouch={setFieldTouched}
															onChange={setFieldValue}
															name="po_number"
															error={touched.po_number && errors.po_number}
															search={false}
															searchPlaceholder="Filter"
															options={this.state.formListData.PO}
														/>
													}
												</React.Fragment>
												}
												{values.type === 'Adjustment' && 
													<React.Fragment>
													<SelectBoxRN
														label="Action"
														placeholder="Increment / Decrement"
														value={values.adjustmentType}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="adjustmentType"
														error={touched.adjustmentType && errors.adjustmentType}
														search={false}
														searchPlaceholder="Filter"
														options={[
															{ key: 'increment', label: 'Increment' },
															{ key: 'decrement', label: 'Decrement' }
														]}
													/>
													<SelectBoxRN
														label="Lot Number"
														placeholder="Select lot number"
														value={values.adjustmentLotNumber}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="adjustmentLotNumber"
														error={touched.adjustmentLotNumber && errors.adjustmentLotNumber}
														search={false}
														searchPlaceholder="Filter"
														options={this.state.formListData.lot}
													/>
													</React.Fragment>
												}
												{values.type !== 'Item' && 
													<React.Fragment>
													<DatePickerRN
														label="Date From"
														placeholder="Select date from"
														value={values.dateFrom}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="dateFrom"
														error={touched.dateFrom && errors.dateFrom}
													/>
													<DatePickerRN
														label="Date To"
														placeholder="Select date to"
														value={values.dateTo}
														onTouch={setFieldTouched}
														onChange={setFieldValue}
														name="dateTo"
														error={touched.dateTo && errors.dateTo}
													/>
													</React.Fragment>
												}

												<Button full onPress={handleSubmit} style={this.styles('submitBtn')}>
													<Text style={this.styles('submitBtnText')}>Generate Report</Text>
												</Button>

												{this.state.genetare && 
													<Button transparent success onPress={() => this.props.navigation.navigate('PDFPreview')} style={this.styles('reportViewBtn')}>
														<Text style={this.styles('reportViewBtnText')}>View Last Generated Report</Text>
													</Button>
												}
												

											</React.Fragment>
										)}
									/>
										:
										<View style={{ margin: -10, borderRadius: 10 }}>
											<SimpleLoader customStyles={{ padding: 20, height: 200, borderWidth: 2, borderColor: '#fff' }} styleType={2} text="Loading form data..." />
										</View>
									}
								</View>
							</KeyboardAvoidingView>
						</ScrollView>

					</View>
					</React.Fragment>
				: 
				<AccessDenied/>
				}
			</View>/** End container*/

		)//End return
	}//End render

	styles = (className) => {
		let dynamicColor = this.props.themeSchema.dynamicColor;
		let dynamicPadding = this.props.themeSchema.dynamicPadding;
		let dynamicStyles = {
			container: {
				backgroundColor: dynamicColor.screenBackground,
			},
			imageContainer: {
				position: 'absolute',
				width: '100%',
				zIndex: 0,
				top: 0
			},
			bgImage: {
				width: '100%',
				height: 250
			},
			content: {
				padding: 15,
				paddingTop: 0,
				paddingBottom: 0,
				borderWidth: 0,
				marginTop: dynamicPadding.screenTopBarPadding,
				marginBottom: 200,
				zIndex: 10,
			},
			headingContainer: {
				height: 100,
				alignItems: 'center',
				justifyContent: 'center'
			},
			heading: {
				color: '#fff',
				fontSize: 30,
				fontWeight: 'bold',

				textShadowColor: '#000',
				textShadowOffset: { width: 1, height: 2 },
				textShadowRadius: 10

			},
			backBtnContainer: {
				position: 'absolute',
				left: dynamicPadding.screenContainerPadding,
				top: (dynamicPadding.screenTopBarPadding + 3),
			},
			backBtn: {
				backgroundColor: dynamicColor.accentColor2,
				width: 40,
				height: 40,
				alitnItems: 'center',
				justifyContent: 'center',
				//elevation:10
			},
			backBtnIcon: {
				color: '#fff',
				fontSize: 22,
				textShadowColor: '#000',
				textShadowOffset: { width: 0, height: 1 },
				textShadowRadius: 5
			},
			formContainer: {
				backgroundColor: dynamicColor.formBackgroundColor,
				padding: 10,
			},
			submitBtn: {
				margin: -10,
				marginTop: 15,
				backgroundColor: dynamicColor.formSubmitBtnBgColor
			},
			submitBtnText: {
				color: dynamicColor.formSubmitBtnTextColor
			},
			reportViewBtn:{
				flex: 1,
				borderWidth:1,
				borderColor:'#999',
				width:'100%',
				alignItems: 'center',
				justifyContent: 'center',
				marginTop:20
			},
			reportViewBtnText:{
				color: 'green',
				fontSize:12
			}
		}
		return dynamicStyles[className];
	}//End style



}//End component

export default connect(mapStateToProps, mapDispatchToState)(Reporting);