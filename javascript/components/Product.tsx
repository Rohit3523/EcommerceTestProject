import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import type Product from '../types/product';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { memo, useCallback, useMemo } from 'react';
import { addItem, removeItem } from '../redux/slice/cart';

interface Props {
    item: Product
}

function ProductItem({ item }: Props){
    const state = useSelector((state: RootState)=> state.cart);
    const dispatch = useDispatch();

    const currentItemCount = useMemo(()=>{
        return state.items.find(x=> x.id === item.id)?.count || 0;
    }, [state])

    function addItemToCart(){
        dispatch(addItem(item));
    }

    function removeItemFromCart(){
        dispatch(removeItem(item))
    }

    return (
        <View style={style.container}>
            <Image resizeMode='contain' source={{ uri: item.image }} style={style.productImage} />
            <Text style={style.productTitle}>{item.title}</Text>
            <Text style={style.productDescription}>{item.description}</Text>
            <Text style={style.productPrice}>Price: {item.price}</Text>
            <View style={style.buttonContainer}>
                <Pressable style={style.button} onPress={()=> removeItemFromCart()}>
                    <Text>-</Text>
                </Pressable>
                <View style={[style.button, { backgroundColor: '#fff' }]}>
                    <Text>{currentItemCount}</Text>
                </View>
                <Pressable style={style.button} onPress={()=> addItemToCart()}>
                    <Text>+</Text>
                </Pressable>
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        marginBottom: 10,
        width: '96%',
        alignSelf: 'center',
        borderRadius: 5,
        alignItems: 'center',
        paddingVertical: 10
    },
    productImage: {
        width: 90,
        height: 90
    },
    productTitle: {
        color: 'black',
        fontWeight: 'bold',
        fontSize: 16,
        marginTop: 10
    },
    productDescription: {
        color: 'black'
    },
    productPrice: {
        marginTop: 10,
        fontSize: 16
    },
    buttonContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 5
    },
    button: {
        backgroundColor: 'lightblue',
        width: '27%',
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 5
    }
})

export default memo(ProductItem);