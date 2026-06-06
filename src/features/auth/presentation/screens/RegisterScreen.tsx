import { View, Text, TouchableOpacity } from "react-native"

export default function RegisterScreen({ navigation, }: any) {
    return (
        <View>
            <Text>RegisterScreen</Text>
            <TouchableOpacity
                onPress={() => navigation.goBack()}>
                <Text>Back to Login</Text>
            </TouchableOpacity>
        </View>
    )
}