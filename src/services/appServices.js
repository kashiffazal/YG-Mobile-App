import { showMessage, hideMessage } from "react-native-flash-message";
const AppServices = {
    showMsg: (type, message, description, position, bgColor, txtColor) => {
        showMessage({
            duration: 10000,
            hideStatusBar: true,
            //floating: true,
            position: (position ? position : 'top'),
            icon: type,
            message: message,
            description: description,
            type: type,
            backgroundColor: (type === 'success' ? '#5cb85ce0' : (type === 'danger' ? '#d8524ed6' : (type === 'warning' ? '#efad4dde' : (type === 'info' ? '#5fc0dee0' : bgColor)))), // background color
            color: txtColor, // text color
        })
    },
    filterArray: (text, dataArray, keys) => {
        const newData = dataArray.filter(item => {
            const textData = text.toUpperCase();
            for (var i = 0; i < keys.length; i++) {
                if (item[keys[i]].toUpperCase().indexOf(textData) > -1) {
                    return item[keys[i]].toUpperCase().indexOf(textData) > -1;
                }//End if condition
            }//End for loop
        });
        return newData;
    },//End function
    dateTime: (keyword) => {

        var date = new Date();
        var dd = date.getDate();
        var mm = date.getMonth() + 1; //January is 0!
        var yyyy = date.getFullYear();
        if (dd < 10) { dd = '0' + dd }
        if (mm < 10) { mm = '0' + mm }
        var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        today = dd + '-' + mm + '-' + yyyy;
        //today = dd+' '+months[mm-1]+' '+yyyy;
        // //return today

        var hours = date.getHours();
        var minutes = date.getMinutes();
        var second = date.getSeconds();
        var ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? '0' + minutes : minutes;
        second = second < 10 ? '0' + second : second;
        var strTime = hours + ':' + minutes + ':' + second + ' ' + ampm;

        if (keyword === 'date') { return today; }
        if (keyword === 'time') { return strTime; }
        if (keyword === 'full') { return today + ' ' + strTime; }
    },//End function
    datePickerValue: (value) => {
        value = value.toString();
        var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        var day = value.substr(8, 2);
        var month = months.indexOf(value.substr(4, 3)) + 1;
        var year = value.substr(11, 4);
        //day = day < 10 ? '0' + day : day;
        month = month < 10 ? '0' + month : month;
        return day + '-' + month + '-' + year;
    },//End function
    firebaseNestedObjectRefId: (arr, mainRefIndex) => {
        let dataMod = [];
        arr = arr.toJSON();
        if (arr !== null) {
            let mainKeys = Object.keys(arr);
            for (var i = 0; i < mainKeys.length; i++) {
                let secondKeys = Object.keys(arr[mainKeys[i]]);
                for (var k = 0; k < secondKeys.length; k++) {
                    arr[mainKeys[i]][secondKeys[k]].rn_ref_id = mainRefIndex + '/' + mainKeys[i] + '/' + secondKeys[k];
                    dataMod.push(arr[mainKeys[i]][secondKeys[k]]);
                }//End for loop
            }//End for loop
        }//End if condition
        return dataMod;
    },
    removeDeliveryFromSubmitted: (firebaseData, localData) => {
        if(localData){
            let deliveryFromArr = [];
            firebaseData.forEach(element => {
                element = element.toJSON();
                deliveryFromArr.push(element.deliveryFrom);
            });//End foreach
            firebaseData = deliveryFromArr;
            //console.warn(deliveryFromArr);


            let deliveryFrom = localData;
            for (var i = 0; i < firebaseData.length; i++) {
                for (var a = 0; a < localData.length; a++) {
                    if (localData[a]['key'] === firebaseData[i]) {
                        deliveryFrom.splice(a, 1);
                    }
                }//End for loop
            }//End for loop

            // for(var i=0; i < deliveryFrom.length;i++){
            //     deliveryFrom[i].key = i;
            // }//End for

            return deliveryFrom;
        }else{
            return false;
        }//End if condition
    },
    setExpenseFormEdit: (fbData,stateData,fieldInitialValues) => {
        fbData = fbData.toJSON();
        if(fbData !== null){
            let key = Object.keys(fbData);
            let expList = fbData[key]['exp'];
            let expListLength = Object.keys(expList).length;
            let resObj = {};
            for(var i=0; i<stateData.length;i++){
                for(var k=0;k<expListLength;k++){
                    let fbObjid = expList[k]['id'];
                    if(fbObjid == stateData[i]['id']){
                        resObj[fbObjid+"=>date"] = expList[k]['date'];
                        resObj[fbObjid+"=>description"] = expList[k]['description'];
                        resObj[fbObjid+"=>amount"] = expList[k]['amount'];
                    }//End if condition
                }//End for loop
            }//End for loop
            return {data:resObj,updateKey:key};
        }else{
            return {data:fieldInitialValues,updateKey:false};//set empty value to all fields
        }//End if condition
    },
}//End functions object
export default AppServices