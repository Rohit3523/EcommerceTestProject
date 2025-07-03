import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '@react-native-vector-icons/ionicons';
import Home from './screens/Home';
import Profile from './screens/Profile';
import Cart from './screens/Cart';
import Header from './components/Header';

const Tab = createBottomTabNavigator();

function Main() {
    return (
        <View style={styles.container}>
            <Header />
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        shadowOffset: {
                            height: 0,
                            width: 0
                        },
                        shadowOpacity: 0,
                        elevation: 0
                    }
                }}
            >
                <Tab.Screen
                    name="Home"
                    component={Home}
                    options={{
                        tabBarIcon: ({ focused, color, size }) => (
                            <Icon name="home" size={size} color={color} />
                        )
                    }}
                />
                <Tab.Screen
                    name="Profile"
                    component={Profile}
                    options={{
                        tabBarIcon: ({ focused, color, size }) => (
                            <Icon name="people" size={size} color={color} />
                        )
                    }}
                />
                <Tab.Screen
                    name="Cart"
                    component={Cart}
                    options={{
                        tabBarIcon: ({ focused, color, size }) => (
                            <Icon name="cart" size={size} color={color} />
                        )
                    }}
                />
            </Tab.Navigator>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default Main;
