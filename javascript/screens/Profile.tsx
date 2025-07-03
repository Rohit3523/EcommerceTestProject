
import { View, Text, StyleSheet } from 'react-native';

function Profile(){
    return (
        <View style={style.container}>
            <Text>Profile Section</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})

export default Profile;