import React from "react";
import { Pressable, PressableProps } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";

type Props = React.PropsWithChildren<PressableProps & { scaleTo?: number }>;

export const PressableScale: React.FC<Props> = ({ children, style, onPress, scaleTo = 0.96, ...rest }) => {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Pressable
      onPressIn={() => (scale.value = withSpring(scaleTo))}
      onPressOut={() => (scale.value = withSpring(1))}
      onPress={onPress}
      {...rest}
    >
      <Animated.View style={animated as any}>{children}</Animated.View>
    </Pressable>
  );
};
