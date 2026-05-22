import React, { Component } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { DatePicker } from 'native-base';
import { connect } from 'react-redux';
import mapStateToProps from '../../../store/mapStateToProps';
import ModalFilterPicker from 'react-native-modal-filter-picker'

import { AntDesign } from '@expo/vector-icons';
import FormServices from '../formServices';
import AppServices from '../../../services/appServices';
//import DatePickerRN from "../datepicker";

const connectModified = connect(mapStateToProps);
export const InputRN = connectModified(
  class InputRN extends Component {
    state = { inputValAvail: null }
    _handleChange = (values) => {
      this.setState({ inputValAvail: FormServices.checkValueForCheckIcon(values) });
      this.props.onChange(this.props.name, values);
    }//End function
    _handleTouch = (values) => { this.props.onTouch(this.props.name); }//End function

    /** If Element has value (Edit)*/
    componentWillMount(){
      if(this.props.value){
        this._handleChange(this.props.value);
      }//End if conition
    }//End componentWillMount

    render() {
      const { styleType, placeholder, label, error, ...rest } = this.props;
      const fs = this.props.formSchema.formStyles1;
      return (
        <View>
          <View style={styles.innerContainer}>
            <View style={styles.labelContainer}>
              <Text style={st(fs, 'label')}>{label}</Text>
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                {...rest}
                placeholder={placeholder}
                placeholderTextColor={this.props.formSchema.formStyles1.placeholderColor}
                onBlur={this._handleTouch}
                onChangeText={this._handleChange}
                style={st(fs, 'input')}
              />
              {this.state.inputValAvail && <AntDesign name='checkcircle' style={styles.successIcon} />}
            </View>
          </View>
          {error && <View style={{ alignItems: 'flex-end' }}><Text style={st(fs, 'error')}>{error}</Text></View>}
        </View>

      )//End return
    }//end render
  }//End function
)//End connectModified

export const TextAreaRN = connectModified(
  class TextAreaRN extends Component {
    state = { inputValAvail: null }
    _handleChange = (values) => {
      this.setState({ inputValAvail: FormServices.checkValueForCheckIcon(values) });
      this.props.onChange(this.props.name, values);
    }//End function
    _handleTouch = (values) => { this.props.onTouch(this.props.name); }//End function

    /** If Element has value (Edit)*/
    componentWillMount(){
      if(this.props.value){
        this._handleChange(this.props.value);
      }//End if conition
    }//End componentWillMount

    render() {
      const { styleType, placeholder, label, error, ...rest } = this.props;
      const fs = this.props.formSchema.formStyles1;
      return (
        <View>
          <View style={{...styles.innerContainer,height:75}}>
            <View style={styles.labelContainer}>
              <Text style={st(fs, 'label')}>{label}</Text>
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                {...rest}
                multiline={true}
                placeholder={placeholder}
                placeholderTextColor={this.props.formSchema.formStyles1.placeholderColor}
                onBlur={this._handleTouch}
                onChangeText={this._handleChange}
                style={st(fs, 'input')}
              />
              {this.state.inputValAvail && <AntDesign name='checkcircle' style={styles.successIcon} />}
            </View>
          </View>
          {error && <View style={{ alignItems: 'flex-end' }}><Text style={st(fs, 'error')}>{error}</Text></View>}
        </View>

      )//End return
    }//end render
  }//End function
)//End connectModified

export const DatePickerRN = connectModified(
  class DatePickerRN extends Component {
    state = { inputValAvail: null, editVal: false, defaultDate : new Date() }
    _handleChange = (values) => {
      this.setState({ editVal: false, inputValAvail: FormServices.checkValueForCheckIcon(values) });
      this.props.onChange(this.props.name, AppServices.datePickerValue(values));
    }//End function
    _handleTouch = (values) => { this.props.onTouch(this.props.name); }//End function

    /** If Element has value (Edit)*/
    componentWillMount(){
      if(this.props.value){
        this.setState({ editVal: true, inputValAvail: FormServices.checkValueForCheckIcon(this.props.value) });
        this.props.onChange(this.props.name, this.props.value);
      }//End if conition
    }//End componentWillMount
    
    render() {
      const { styleType, placeholder, label, error, ...rest } = this.props;
      const fs = this.props.formSchema.formStyles1;
      return (
        <View>
          <View style={styles.innerContainer}>
            <View style={styles.labelContainer}>
              <Text style={st(fs, 'label')}>{label}</Text>
            </View>
            <View style={styles.inputContainer}>
              
              {this.state.editVal && <Text style={st(fs, 'datePickerTextEdit')}>{this.props.value}</Text>}

              <DatePicker
                {...rest}
                style={{ borderWidth: 1 }}
                defaultDate={this.state.defaultDate}
                minimumDate={new Date(2018, 1, 1)}
                maximumDate={new Date(2050, 12, 31)}
                locale={"en"}
                timeZoneOffsetInMinutes={undefined}
                modalTransparent={true}
                animationType={"fade"}
                androidMode={"default"}
                placeHolderText={placeholder}
                //formatChosenDate={new Date(2018, 4, 4)}
                textStyle={st(fs, 'datePicker')}
                placeHolderTextStyle={this.state.editVal ? {...st(fs, 'datePickerPlaceholder'),'color':'transparent'} : st(fs, 'datePickerPlaceholder')}
                onDateChange={this._handleChange}
                disabled={false}
                onBlur={this._handleTouch}
              />
              {this.state.inputValAvail && <AntDesign name='checkcircle' style={styles.successIcon} />}
            </View>
          </View>
          {error && <View style={{ alignItems: 'flex-end' }}><Text style={st(fs, 'error')}>{error}</Text></View>}
        </View>

      )//End return
    }//end render
  }//End function
)//End connectModified

export const SelectBoxRN = connectModified(
  class SelectBoxRN extends Component {
    state = { visible: false, picked: null, inputValAvail: null };
    onSelect = (options, selected) => {
      for (let i = 0; i <= options.length; i++) {
        if (options[i].key == selected) {
          this.setState({ picked: options[i]['label'], visible: false })//end set state
          this._handleChange(selected);
          break;//break loop
        }//End if condition
      }//end for loop
    }//End function

    _handleChange = (values) => {
      this.setState({ inputValAvail: FormServices.checkValueForCheckIcon(values) });
      this.props.onChange(this.props.name, values);
    }//End function
    _handleTouch = (values) => { this.props.onTouch(this.props.name); }//End function

    /** If Element has value (Edit)*/
    componentWillMount(){
      if(this.props.value){
        this.onSelect(this.props.options,this.props.value);
      }//End if conition
    }//End componentWillMount

    render() {
      const { styleType, placeholder, label, error, ...rest } = this.props;
      const fs = this.props.formSchema.formStyles1;
      return (
        <View>
          <View style={styles.innerContainer}>
            <View style={styles.labelContainer}>
              <Text style={st(fs, 'label')}>{label}</Text>
            </View>
            <View style={styles.inputContainer}>
              <TouchableOpacity style={{ flex: 1, justifyContent: 'center' }} onPress={() => this.setState({ visible: true })}>
                {this.state.picked ? <Text style={st(fs, 'selectBoxInput')}>{this.state.picked}</Text> : <Text style={st(fs, 'selectBoxPlaceholder')}>{placeholder}</Text>}
              </TouchableOpacity>
              <ModalFilterPicker
                {...rest}
                visible={this.state.visible}
                onSelect={(selected) => this.onSelect(this.props.options, selected)}
                onCancel={() => this.setState({ visible: false })}
              />
              {this.state.inputValAvail && <AntDesign name='checkcircle' style={styles.successIcon} />}
            </View>
          </View>
          {error && <View style={{ alignItems: 'flex-end' }}><Text style={st(fs, 'error')}>{error}</Text></View>}
        </View>

      )//End return
    }//end render
  }//End function
)//End connectModified






const st = (dynamicVariables, className) => {
  let dynamicStyles = {
    label: {
      fontSize: dynamicVariables.labelFontSize,
      fontWeight: 'bold',
      color: dynamicVariables.labelColor,
    },
    input: {
      //borderWidth:1,
      fontSize: dynamicVariables.inputFontSize,
      height: '100%',
      paddingLeft: 5,
      color: dynamicVariables.inputColor
    },
    datePicker: {
      fontSize: dynamicVariables.inputFontSize,
      color: dynamicVariables.inputColor,
      padding: 15,
      paddingLeft: 5,
    },
    datePickerPlaceholder: {
      fontSize: dynamicVariables.inputFontSize,
      color: dynamicVariables.placeholderColor,
      padding: 15,
      paddingLeft: 5,
    },
    datePickerTextEdit:{
      fontSize: dynamicVariables.inputFontSize,
      color: dynamicVariables.inputColor,
      padding: 15,
      paddingLeft: 5,
      position:'absolute',
      //zIndex:2
    },
    selectBoxInput: {
      fontSize: dynamicVariables.inputFontSize,
      color: dynamicVariables.inputColor,
      paddingLeft: 5,
    },
    selectBoxPlaceholder: {
      fontSize: dynamicVariables.inputFontSize,
      color: dynamicVariables.placeholderColor,
      paddingLeft: 5,
    },
    error: {
      color: dynamicVariables.errorColor,
      fontSize: dynamicVariables.errorFontSize,
      paddingLeft: 30
    },
  }
  return dynamicStyles[className];
}//End style

const styles = StyleSheet.create({
  innerContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e0dce3',
    height: 50
  },
  labelContainer: {
    justifyContent: 'center',
    width: '34%',
  },
  inputContainer: {
    width: '66%',
    justifyContent: 'center'
  },
  successIcon: {
    position: 'absolute',
    top: 16,
    right: 0,
    fontSize: 16,
    color: '#69d418'
  }
});
