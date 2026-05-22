import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';


export default class EXFormPreview extends Component {


    expListView = (data) => {
        const dataArray = Object.values(data);
        //console.warn(dataArray);
        return dataArray.map((item) => {
            return (
                <View key={item.id} style={styles.expenseFieldContainer}>
                    <View style={styles.expenseFieldTitleContainer}><Text style={styles.expenseFieldTitle}>{item.title}</Text></View>
                    <View style={styles.row}>
                        <View style={styles.rowLabel}><Text style={styles.label}>Date:</Text></View>
                        <View style={styles.rowValue}><Text style={styles.value}>{item.date}</Text></View>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.rowLabel}><Text style={styles.label}>Amount</Text></View>
                        <View style={styles.rowValue}><Text style={styles.value}>{item.amount}</Text></View>
                    </View>
                    <View style={{...styles.row,height:'auto'}}>
                        <View style={{...styles.rowLabel,height:30}}><Text style={styles.label}>Description:</Text></View>
                        <View style={styles.rowValue}><Text style={styles.value}>{item.description}</Text></View>
                    </View>
                </View>
            )//End return
        })
    }//End function




	render() {
		const { data } = this.props;
		return (
			<View style={{ flex: 1, paddingBottom:50 }}>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Last inserted date:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.insert_date}, {data.insert_time}</Text></View>
				</View>
                {this.expListView(data.exp)} 
			</View>
		);
	}
}


const styles = StyleSheet.create({
	row: {
		//flex:1,
		flexDirection: 'row',
		justifyContent: 'center',
		borderBottomWidth: 1,
		borderBottomColor: '#c8c8c8',
		height: 30,
	},
	rowLabel: {
		//flex:1,
		fontWeight: 'bold',
		width: '50%',
		fontSize: 12,
		borderWidth: 0,
		justifyContent: 'center'
	},
	rowValue: {
		//flex:1,
		width: '50%',
		fontSize: 12,
		borderWidth: 0,
		justifyContent: 'center'
	},
	label:{
		fontWeight:'bold',
		fontSize:12,
	},
	value:{
		fontSize:12,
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
});