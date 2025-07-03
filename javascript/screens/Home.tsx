
import { useQuery } from '@tanstack/react-query';
import { View, Text, ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import { getProducts } from '../functions/request';
import ProductItem from '../components/Product';

function Home(){
    const { isLoading, data } = useQuery({
        queryKey: ['products'],
        queryFn: getProducts
    });
    
    if(isLoading){
        return (
            <View style={style.loadingContainer}>
                <ActivityIndicator size={'large'}/>
            </View>
        )
    }

    return (
        <View style={style.container}>
            <FlatList
                data={data?.data}
                renderItem={({ item })=>{
                   return <ProductItem item={item} />
                }}
                contentContainerStyle={{
                    paddingTop: 5
                }}
            />
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center'
    }
})

export default Home;