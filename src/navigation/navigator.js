import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import Contacts from "../screens/contacts";
import Profile from "../screens/profile"
import React from "react";

export default function Navigator(){
    const Stack = createStackNavigator();
    return(
        <NavigationContainer>
            <Stack.Navigator>

                <Stack.Screen
                name = "contacts"
                component = {Contacts}
                options = {{headerTransparent: true, headerShown: false}}
                />
            
                <Stack.Screen
                name = "profile"
                component = {Profile}
                options = {{headerShown: false}}
                />

            </Stack.Navigator>
        </NavigationContainer>
    )
}