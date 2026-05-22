import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';



export default class POFormPreviewWA extends Component {
	
	deliveryFrom = (arr) => {
		if(arr && arr.length > 0){
			return arr.map((data,i) => {
				return(
					<View>
						{i === 0 && <View style={{marginTop:30}}><Text style={{fontWeight:'bold',height:25}}>Delivery From:-</Text></View>}
						<View style={styles.detailContainer} key={i}>
							<View style={styles.row}>
								<View style={styles.rowLabel}><Text style={styles.label}>{data.name}</Text></View>
								<View style={styles.rowValue}><Text style={styles.value}>{data.weight}</Text></View>
							</View>
						</View>
					</View>
				)
			})
		}else{
			return null;
		}//End if condition
	}//End function
	

	poHistory = (arr) => {
		if(arr.length > 0){
			return arr.map((data,i) => {
				//console.warn(datapo_receive_date);
				return(
					<View>
						{i === 0 && <View style={{marginTop:30}}><Text style={{fontWeight:'bold',height:25}}>PO History:-</Text></View>}
						<View style={styles.detailContainer} key={i}>
							<View style={styles.row}>
								<View style={styles.rowLabel}><Text style={styles.label}>Reciving Date:</Text></View>
								<View style={styles.rowValue}><Text style={styles.value}>{data.po_receive_date}</Text></View>
							</View>
							{data.deliveryFromName && 
								<View style={styles.row}>
									<View style={styles.rowLabel}><Text style={styles.label}>Delivery To:</Text></View>
									<View style={styles.rowValue}><Text style={styles.value}>{data.deliveryFromName}</Text></View>
								</View>
							}
							<View style={styles.row}>
								<View style={styles.rowLabel}><Text style={styles.label}>Weight (kg):</Text></View>
								<View style={styles.rowValue}><Text style={styles.value}>{data.weight}</Text></View>
							</View>
							{data.lot_number ?
								<View style={styles.row}>
									<View style={styles.rowLabel}><Text style={styles.label}>Lot No:</Text></View>
									<View style={styles.rowValue}><Text style={styles.value}>{data.lot_number}</Text></View>
								</View>
								:
								<View style={styles.row}>
									<View style={styles.rowLabel}><Text style={styles.label}>SO No:</Text></View>
									<View style={styles.rowValue}><Text style={styles.value}>{data.so_number}</Text></View>
								</View>
							}

							<View style={styles.row}>
								<View style={styles.rowLabel}><Text style={styles.label}>Truck No:</Text></View>
								<View style={styles.rowValue}><Text style={styles.value}>{data.truck_number}</Text></View>
							</View>
							<View style={styles.row}>
								<View style={styles.rowLabel}><Text style={styles.label}>No of Bags:</Text></View>
								<View style={styles.rowValue}><Text style={styles.value}>{data.number_of_bags}</Text></View>
							</View>
							{data.godown_name &&
								<View style={styles.row}>
									<View style={styles.rowLabel}><Text style={styles.label}>Godown:</Text></View>
									<View style={styles.rowValue}><Text style={styles.value}>{data.godown_name}</Text></View>
								</View>							
							}
							<View style={styles.row}>
								<View style={styles.rowLabel}><Text style={styles.label}>Transporter:</Text></View>
								<View style={styles.rowValue}><Text style={styles.value}>{data.transporter}</Text></View>
							</View>
							<View style={styles.row}>
								<View style={styles.rowLabel}><Text style={styles.label}>Loader:</Text></View>
								<View style={styles.rowValue}><Text style={styles.value}>{data.loader}</Text></View>
							</View>
						</View>
					</View>
				)
			})
		}else{
			return null;
		}//End if condition
	}//End function
	

	render() {
		const { data } = this.props;
		return (
			
				<View style={{flex:1,paddingBottom:20}}>
					<View style={styles.row}>
						<View style={styles.rowLabel}><Text style={styles.label}>PO Date:</Text></View>
						<View style={styles.rowValue}><Text style={styles.value}>{data.po_date}</Text></View>
					</View>
					<View style={styles.row}>
						<View style={styles.rowLabel}><Text style={styles.label}>Weight (kg):</Text></View>
						<View style={styles.rowValue}><Text style={styles.value}>{data.quantity}</Text></View>
					</View>
					<View style={styles.row}>
								<View style={styles.rowLabel}><Text style={styles.label}>Remaining Weight (kg):</Text></View>
								<View style={styles.rowValue}><Text style={styles.value}>{data.remainingBalance}</Text></View>
							</View>
					<View style={styles.row}>
						<View style={styles.rowLabel}><Text style={styles.label}>Item:</Text></View>
						<View style={styles.rowValue}><Text style={styles.value}>{data.item}</Text></View>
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
						<View style={styles.rowLabel}><Text style={styles.label}>Seller:</Text></View>
						<View style={styles.rowValue}><Text style={styles.value}>{data.seller}</Text></View>
					</View>
					<View style={styles.row}>
						<View style={styles.rowLabel}><Text style={styles.label}>File Referance:</Text></View>
						<View style={styles.rowValue}><Text style={styles.value}>{data.file_reference}</Text></View>
					</View>
					<View style={styles.row}>
						<View style={styles.rowLabel}><Text style={styles.label}>Packing:</Text></View>
						<View style={styles.rowValue}><Text style={styles.value}>{data.packing}</Text></View>
					</View>
					{this.deliveryFrom(data.deliveryFromArr)}
					{this.poHistory(data.por_data)}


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
        marginBottom:10
    }
});