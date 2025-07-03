import Main from "./javascript/Main";
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import store from "./javascript/redux/store";

const queryClient = new QueryClient()

function App() {
    return (
        <NavigationContainer>
            <Provider store={store}>
                <QueryClientProvider client={queryClient}>
                    <Main />
                </QueryClientProvider>
            </Provider>
        </NavigationContainer>
    )
}

export default App;