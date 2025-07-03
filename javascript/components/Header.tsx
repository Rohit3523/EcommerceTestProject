import { memo, useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Icon from '@react-native-vector-icons/evil-icons';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { useNavigation } from '@react-navigation/native';

function Header(){
    const state = useSelector((state: RootState)=> state.cart);
    const navigation = useNavigation();

    const totalCount = useMemo(()=>{
        return state.items.reduce((prev, value)=> prev + value.count, 0)
    }, [state]);

    return (
        <View style={style.container}>
            <Text style={style.title}>Ecommerce Cart</Text>
            <Pressable style={style.cartContainer} onPress={()=>{
                navigation.navigate("Cart")
            }}>
                <Text style={style.itemCount}>{totalCount}</Text>
                <Icon name='cart' size={25} />
            </Pressable>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        width: '100%',
        height: 60,
        borderBottomColor: '#eee',
        borderBottomWidth: 1,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    title: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 18
    },
    cartContainer: {
        flexDirection: 'row'
    },
    itemCount: {
        fontSize: 16,
        marginRight: 5 
    }
})

export default memo(Header);