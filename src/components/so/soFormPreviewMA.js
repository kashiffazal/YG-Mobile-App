import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';


export default class POFormPreview extends Component {
	render() {
		const { data } = this.props;
		return (
			<View style={{ flex: 1 }}>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Delivery Date:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.so_delivery_date}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Weight(kg):</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.weight}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Lot Number:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.lot_number}</Text></View>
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
					<View style={styles.rowLabel}><Text style={styles.label}>Buyer:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.buyer}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Broker:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.broker}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>File Referance:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.file_reference}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Packing:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.packing}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Truck No:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.truck_number}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Loader:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.loader_ref_id.split('=>')[1]}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Transporter:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.transporter_ref_id.split('=>')[1]}</Text></View>
				</View>
				<View style={styles.row}>
					<View style={styles.rowLabel}><Text style={styles.label}>Entry Date:</Text></View>
					<View style={styles.rowValue}><Text style={styles.value}>{data.insert_date}, {data.insert_time}</Text></View>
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
        height:270,
        borderWidth:1,
        padding:15,
        borderRadius:5,
        marginTop:30
    }
});