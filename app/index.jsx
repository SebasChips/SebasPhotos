import { Platform } from 'react-native';
import { Redirect } from 'expo-router';

export default function App() {
    if (Platform.OS === 'web') {
        return <Redirect href="/web/indexWeb" />;
    }
    else if(Platform.OS === 'android'){
        return <Redirect href="/android/indexAndroid" />;
    }
    else if(Platform.OS === 'ios'){
        return <Redirect href="/ios/indexIos" />;
    }
}
