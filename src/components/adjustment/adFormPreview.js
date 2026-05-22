import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';


export default class FormPreview extends Component {
	render() {
		const { data } = this.props;
		return (
			<View style={{ flex: 1 }}>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Lot Number:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.lot_number}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}>
                        <Text style={styles.label}>
                            {data.increment === "" ? "Decrement(-): " : "Increment(+): "}
                        </Text>
                    </View>
					<View style={styles.rowValue}>
                        <Text style={styles.value}>
                            {data.increment === "" ? data.decrement : data.increment}
                        </Text>
                    </View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Adjustment Date:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.insert_date}, {data.insert_time}</Text></View>
				</View>

                <View style={styles.detailContainer}>
                    <View>
                        <Text style={{fontWeight:'bold',height:25}}>Lot Details:-</Text>					
                    </View>

                    <View style={styles.row}>
                        <View style={styles.rowLabel}><Text style={styles.label}>Item:</Text></View>
                        <View style={styles.rowValue}><Text style={styles.value}>{data.item_abbr}</Text></View>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.rowLabel}><Text style={styles.label}>Variety:</Text></View>
                        <View style={styles.rowValue}><Text style={styles.value}>{data.variety}</Text></View>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.rowLabel}><Text style={styles.label}>Origin:</Text></View>
                        <View style={styles.rowValue}><Text style={styles.value}>{data.origin}</Text></View>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.rowLabel}><Text style={styles.label}>Godown:</Text></View>
                        <View style={styles.rowValue}><Text style={styles.value}>{data.godown_name}</Text></View>
                    </View>
                </View>
                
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
    detailContainer:{
        //flex:1,
        flexDirection:'column',
        //height:270,
        borderWidth:1,
        padding:15,
        borderRadius:5,
        marginTop:30
    }
});