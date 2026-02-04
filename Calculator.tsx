import React, { useState } from 'react';
import { View, Text, TextInput, Button, Stylesheet } from 'react-native';

function CalculatorApp() {

    return (
        <View>
            <TextInput></TextInput>
            <TextInput></TextInput>
            <View>
                <Button>Plus (+)</Button>
                <Button>Minus (-)</Button>
                <Button>Multiply (x)</Button>
                <Button>Divide (/)</Button>
            </View>
            <Text>Result: -</Text>
        </View>
    );

}

export default CalculatorApp;