import { View } from "react-native";

const Spacer = ({ height = 30, width = '100%', style, ...props }) => {
    return <View style={[{ height, width }, style]} {...props} />;
}
export default Spacer;