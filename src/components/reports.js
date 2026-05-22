import React from 'react';
import {Text, View} from 'react-native';
import HeaderRN from './common/header';

const Reports = ({navigation}) => {
  return(
    <View>
      <HeaderRN text="Reports" openDrawer={() => navigation.openDrawer()}/>
      <Text>Reports</Text>
    </View>
  )
}//End component

export default Reports;
