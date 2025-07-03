import { View, Text, StyleSheet, FlatList } from 'react-native';
import ProductItem from '../components/Product';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { useMemo } from 'react';

function Cart() {
    const state = useSelector((state: RootState)=> state.cart);

    const productTotal = useMemo(()=>{
        const value = state.items.reduce((prev, value)=> prev + (value.count * value.price), 0);
        return value.toFixed(2);
    }, [state]);

    return (
        <View style={style.container}>
            <FlatList
                data={state.items}
                renderItem={({ item }) => {
                    return <ProductItem item={item} />
                }}
                contentContainerStyle={{
                    paddingTop: 5
                }}
                ListEmptyComponent={()=>{
                    return (
                        <View style={style.emptyContainer}>
                            <Text>Your Cart Bag is Empty Please Add Product in your Cart</Text>
                        </View>
                    )
                }}
            />
            <View style={[style.totalContainer, { display: state.items.length === 0 ? 'none' : 'flex' }]}>
                <Text style={style.totalText}>Total: {productTotal}</Text>
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1
    },
    emptyContainer: {
        height: 700,
        justifyContent: 'center',
        alignItems: 'center'
    },
    totalContainer: {
        position: 'absolute',
        bottom: 20,
        right: 100,
        left: 100,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingVertical: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#eee'
    },
    totalText: {
        fontSize: 18
    }
})

export default Cart;