import React, { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

function WeightConverterApp() {

    return (
        <View>
            <Text>Enter your Weight here (in kg)</Text>
            <TextInput keyboardType="numeric"></TextInput>
            <Button></Button>
            <Text>Result: -</Text>
        </View>
    );

}

export default WeightConverterApp;