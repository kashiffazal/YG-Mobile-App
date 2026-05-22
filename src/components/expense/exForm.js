import React, { Component } from 'react';
import { Text, View, KeyboardAvoidingView, Image, ScrollView } from 'react-native';
import { Button } from 'native-base';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import mapDispatchToState from '../../store/action';
import { InputRN, SelectBoxRN, DatePickerRN, TextAreaRN } from '../formComponents/formElements1'
import axios from 'axios';
import LoaderScreen from '../common/loaderScreen';
import SimpleLoader from '../common/simpleLoader';
import AppServices from '../../services/appServices';
import firebase from 'firebase';


class EXForm extends Component {
  state = {
    loader: false,
    showForm: false,
    lotList: [],
    POList: [],
    exList: [],
    initialValues: {},
    fieldInitialValues : {},
    loadFBTempValues : true,
    updateKey:false,
    fbLoader: false,
  }

  _handleSubmit = (values) => {
    
    if(values.dataType === 'Lot' && values.lot_number == ""){
      AppServices.showMsg('info', 'Error', 'Please select lot number');
      return false;
    }//End if condition

    if(values.dataType === 'PO' && values.po_number == ""){
      AppServices.showMsg('info', 'Error', 'Please select PO number');
      return false;
    }//End if condition

    this.setState({ loader: true });

    //Setting partial object for each expenses
    let res = [];
    let valObj = Object.keys(values);
    let exList = this.state.exList;
    for (var i = 0; i < exList.length; i++) {
      let tempObj = {};
      for (var k = 0; k < valObj.length; k++) {
        let idRef = valObj[k].split('=>');
        if (exList[i]['id'] == idRef[0]) {
          tempObj['id'] = idRef[0];
          tempObj['title'] = exList[i]['title'];
          tempObj[idRef[1]] = values[valObj[k]];
        }//End if condition
      }//End for loop
      res.push(tempObj);
    }//End for loop
    /** --------------------------------------*/

    setTimeout(() => {
      let postVar = {};
      postVar.dataType = values.dataType;
      postVar.lot_number = values.lot_number;
      postVar.po_number = values.po_number;
      postVar.exp = res;
      postVar.user_name = this.props.globalVariables.userData.name;
      postVar.user_ref_id = this.props.globalVariables.userData.id;
      postVar.seen = false;
      postVar.ex = true;
      postVar.insert_date = AppServices.dateTime('date');
      postVar.insert_time = AppServices.dateTime('time');

      let lotPoNumber = (values.dataType === 'Lot' ? values.lot_number : values.po_number);

      if (this.state.updateKey) {
        firebase.database().ref('exp/'+lotPoNumber+'/'+this.state.updateKey).set(postVar).then(() => {
          AppServices.showMsg('success', 'Success', 'Form has been updated successfully.');
          this.props.navigation.goBack();
          this.setState({ loader: false });
        }).catch((error) => {
          this.setState({ loader: false });
          AppServices.showMsg('danger', 'Error', "Interval Server Error," + error);
        });
      } else {
        firebase.database().ref('exp/'+lotPoNumber).push(postVar).then(() => {
          AppServices.showMsg('success', 'Success', 'Form has been submitted successfully.');
          this.props.navigation.goBack();
          this.setState({ loader: false });
        }).catch((error) => {
          this.setState({ loader: false });
          AppServices.showMsg('danger', 'Error', "Interval Server Error," + error);
        });
      }//End if condition
    }, 2000);
  }//End function

  _getFirebaseData = (lotPoNumber,values) => {
    if(this.state.loadFBTempValues != lotPoNumber){
      this.setState({ fbLoader: true });
      setTimeout(()=>{
        firebase.database().ref('exp/'+lotPoNumber).on('value', (fbData) => {
          data = AppServices.setExpenseFormEdit(fbData,this.state.exList,this.state.fieldInitialValues);
          this.setState({
            loadFBTempValues:lotPoNumber,
            updateKey: data.updateKey,
            initialValues : {...this.state.initialValues,...values,...data.data},
          }, () => {this.setState({fbLoader: false}); });
        })//End firebase
      },2000);
    }//End if condition
  }//End fucntion


  componentWillMount() {

    axios.get(this.props.globalVariables.domainPath + '?a=exForm').then((res) => {
      //console.warn(res.data);
      if (res.data.status === 'true') {
        this.setState({
          lotList: res.data.dataLot,
          POList: res.data.dataPO,
          exList: res.data.exList,
          fieldInitialValues: res.data.fieldInitialValues,
          initialValues: {
            dataType: 'Lot',
            lot_number: '',
            po_number: '',
            ...res.data.fieldInitialValues
          },
        }, () => {

          //When it will redirect from expense log ------------//
          
          if(this.props.navigation.getParam('edit')){
            let exValues = this.props.navigation.getParam('data');
            let initialValues = {
              dataType: exValues.dataType,
              lot_number: exValues.lot_number,
              po_number: exValues.po_number
            };
            this.setState({initialValues : {...this.state.initialValues,...initialValues}});
          }//End if condition
          //---------------------------------------------------//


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
        {this.state.loader ? <LoaderScreen styleType={2} text="Please wait..." /> : 
        <React.Fragment>
          <View style={this.styles('imageContainer')}>
            <Image style={this.styles('bgImage')} source={require('../../../assets/images/bg-form-img.jpg')} />
          </View>

          <View style={{ ...this.styles('content'), borderWidth: 0 }}>

          <View style={this.styles('backBtnContainer')}>
            <Button rounded style={this.styles('backBtn')} onPress={() => this.props.navigation.goBack()}>
              <MaterialCommunityIcons style={this.styles('backBtnIcon')} name="arrow-left" />
            </Button>
          </View>

          <View style={this.styles('headingContainer')}>
            <Text style={{ ...this.styles('heading'), fontSize: 30 }}>FORM</Text>
            <Text style={{ ...this.styles('heading'), fontSize: 25 }}>Expenses</Text>
          </View>

          <ScrollView style={{ borderWidth: 0, elevation: 10}}>
            <KeyboardAvoidingView behavior="padding" enabled>
              <View style={this.styles('formContainer')}>
                {this.state.fbLoader ? 
                  <View style={{ margin: -10, borderRadius: 10 }}>
                    <SimpleLoader customStyles={{ padding: 20, height: 200, borderWidth: 2, borderColor: '#fff' }} styleType={1} text="Loading form data..." />
                  </View>
                : 
                <React.Fragment>
                  {this.state.showForm ?
                    <Formik
                      initialValues={this.state.initialValues}
                      onSubmit={this._handleSubmit}
                      // validationSchema={Yup.object().shape({
                      //   lot_number_ref_id: Yup.string().required('Please provide lot number'),
                      // })}
                      render={({ values, form, handleSubmit, handleChange, setFieldValue, errors, touched, setFieldTouched }) => (
                        <React.Fragment>
                          <SelectBoxRN
                            label="Lot / PO"
                            placeholder="Select Lot / PO"
                            value={values.dataType}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="dataType"
                            error={touched.item_ref_id && errors.item_ref_id}
                            search={false}
                            searchPlaceholder="Filter"
                            error={touched.dataType && errors.dataType}
                            options={[{ key: 'Lot', label: 'Lot' }, { key: 'PO', label: 'PO' }]}
                          />
                          {values.dataType === 'Lot' &&
                            <SelectBoxRN
                              label="Lot Number"
                              placeholder="Select Lot Number"
                              value={values.lot_number}
                              onTouch={setFieldTouched}
                              onChange={setFieldValue}
                              name="lot_number"
                              error={touched.item_ref_id && errors.item_ref_id}
                              search={false}
                              searchPlaceholder="Filter"
                              error={touched.lot_number && errors.lot_number}
                              options={this.state.lotList}
                            />
                          }
                          {values.dataType === 'PO' &&
                            <SelectBoxRN
                              label="PO Number"
                              placeholder="Select Lot Number"
                              value={values.po_number}
                              onTouch={setFieldTouched}
                              onChange={setFieldValue}
                              name="po_number"
                              error={touched.item_ref_id && errors.item_ref_id}
                              search={false}
                              searchPlaceholder="Filter"
                              error={touched.po_number && errors.po_number}
                              options={this.state.POList}
                            />
                          }
                          {(values.dataType === 'Lot' && values.lot_number != "") && this._getFirebaseData(values.lot_number,values)}
                          {(values.dataType === 'PO' && values.po_number != "") && this._getFirebaseData(values.po_number,values)}

                          {this.state.exList.length > 0 &&
                            this.state.exList.map((item) => {
                              return (
                                <View key={item.id} style={this.styles('expenseFieldContainer')}>
                                  <View style={this.styles('expenseFieldTitleContainer')}><Text style={this.styles('expenseFieldTitle')}>{item.title}</Text></View>
                                  <DatePickerRN
                                    label="Select Date"
                                    placeholder="Please select date"
                                    value={values[item.fieldNameDate]}
                                    onTouch={setFieldTouched}
                                    onChange={setFieldValue}
                                    name={item.fieldNameDate}
                                    error={touched[item.fieldNameDate] && errors[item.fieldNameDate]}
                                  />
                                  <InputRN
                                    label="Amount"
                                    placeholder="Expense Amount"
                                    autoCapitalize="none"
                                    value={values[item.fieldNameAmount]}
                                    onTouch={setFieldTouched}
                                    onChange={setFieldValue}
                                    name={item.fieldNameAmount}
                                    error={touched[item.fieldNameAmount] && errors[item.fieldNameAmount]}
                                  />
                                  <TextAreaRN
                                    label="Description (Optional)"
                                    placeholder="Some description"
                                    autoCapitalize="none"
                                    value={values[item.fieldNameDesc]}
                                    onTouch={setFieldTouched}
                                    onChange={setFieldValue}
                                    name={item.fieldNameDesc}
                                    error={touched[item.fieldNameDesc] && errors[item.fieldNameDesc]}
                                  />

                                </View>
                              )//End return
                            })//End maping
                          }{/** End state condition for expense list*/}

                          <Button full onPress={handleSubmit} style={{ marginTop: 10, backgroundColor: '#efb51a' }}>
                            <Text style={{ color: '#fff' }}>Submit</Text>
                          </Button>
                          

                        </React.Fragment>
                      )}
                    />
                    :
                    <View style={{ margin: -10, borderRadius: 10 }}>
                      <SimpleLoader customStyles={{ padding: 20, height: 200, borderWidth: 2, borderColor: '#fff' }} styleType={2} text="Loading form data..." />
                    </View>
                  }
                </React.Fragment>
                }
              </View>
            </KeyboardAvoidingView>
          </ScrollView>

        </View>
        </React.Fragment>
        }{/** End loader condition*/}
      </View>/** End container*/

    )//End return
  }//End render

  styles = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicPadding = this.props.themeSchema.dynamicPadding;
    let dynamicStyles = {
      container: {
        backgroundColor: dynamicColor.screenBackground,
        height: '100%'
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
        marginBottom: 100,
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
      expenseFieldContainer: {
        borderWidth: 1,
        borderColor: '#c9c9c9',
        padding: 10,
        marginBottom: 5,
      },
      expenseFieldTitleContainer: {
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        borderBottomWidth: 1,
        borderColor: '#c9c9c9',
        margin: -10,
        marginBottom: 0,
        padding: 5,
      },
      expenseFieldTitle: {
        color: '#7e3d3d',
        //fontWeight:'bold'
        fontSize: 12
      },
      submitBtnText: {
        color: dynamicColor.formSubmitBtnTextColor
      }
    }
    return dynamicStyles[className];
  }//End style



}//End component

export default connect(mapStateToProps, mapDispatchToState)(EXForm);