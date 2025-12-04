import { Dimensions, Platform, StatusBar } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");
export { screenWidth, screenHeight };

const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

export const scale = (size: number): number =>
  (screenWidth / BASE_WIDTH) * size;

export const verticalScale = (size: number): number =>
  (screenHeight / BASE_HEIGHT) * size;

export const moderateScale = (size: number, factor = 0.5): number =>
  size + (scale(size) - size) * factor;

export const moderateScaleVertical = (size: number, factor = 0.5): number =>
  size + (verticalScale(size) - size) * factor;

export const fontR = (fontSize: number): number => {
  return Platform.OS === "android" ? RFValue(fontSize + 1.5) : RFValue(fontSize);
};

export const textScale = (size: number): number =>
  Math.round((size * screenHeight) / BASE_HEIGHT);
