import React from "react";
import { View, StyleSheet, Image, Dimensions } from "react-native";
import Svg, { Path } from "react-native-svg";

const { width } = Dimensions.get("window");
const HEIGHT = Math.round(width * 0.6); // adjust ratio as needed

export const CurvedHeader: React.FC<{ image: any }> = ({ image }) => {
  return (
    <View style={{ width, height: HEIGHT }}>
      <Image source={image} style={styles.image} />
      <Svg
        width={width}
        height={140}
        viewBox={`0 0 ${width} 140`}
        style={styles.svg}
      >
        {/* Deep bezier curve that matches the screenshot */}
        <Path
          d={`
            M0 0
            Q ${width * 0.5} 180 ${width} 0
            L ${width} 140
            L 0 140 Z
          `}
          fill="#fff"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: HEIGHT,
    resizeMode: "cover",
  },
  svg: {
    position: "absolute",
    bottom: -1,
    left: 0,
  },
});
