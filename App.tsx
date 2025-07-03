import Main from "./javascript/Main";
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import store from "./javascript/redux/store";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "react-native";

const queryClient = new QueryClient()

function App() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <StatusBar barStyle={'dark-content'} backgroundColor={'#fff'}/>
            <NavigationContainer>
                <Provider store={store}>
                    <QueryClientProvider client={queryClient}>
                        <Main />
                    </QueryClientProvider>
                </Provider>
            </NavigationContainer>
        </SafeAreaView>
    )
}

export default App;