import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import Home from './src/components/Home';
import ProductDetail from './src/components/ProductDetail';
import Cart from './src/components/Cart';
import Profile from './src/components/Profile';
import Login from './src/components/Login';
import Register from './src/components/Register';

const Stack = createStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#007bff',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen 
              name="Home" 
              component={Home} 
              options={{ title: 'StyleCart' }}
            />
            <Stack.Screen 
              name="ProductDetail" 
              component={ProductDetail} 
              options={{ title: 'Product Details' }}
            />
            <Stack.Screen 
              name="Cart" 
              component={Cart} 
              options={{ title: 'Shopping Cart' }}
            />
            <Stack.Screen 
              name="Profile" 
              component={Profile} 
              options={{ title: 'Profile' }}
            />
            <Stack.Screen 
              name="Login" 
              component={Login} 
              options={{ title: 'Sign In', headerShown: false }}
            />
            <Stack.Screen 
              name="Register" 
              component={Register} 
              options={{ title: 'Create Account', headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </AuthProvider>
  );
}
