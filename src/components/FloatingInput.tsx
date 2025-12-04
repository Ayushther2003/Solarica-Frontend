import React, { useState, useEffect } from "react";
import { View, TextInput, Text, StyleSheet, TextInputProps } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from "react-native-reanimated";
import { Colors } from "../theme";


type Props = TextInputProps & {
  label: string;
  error?: string | null;
  icon?: React.ReactNode;
};

export const FloatingInput: React.FC<Props> = ({ label, error, icon, style, value, onChangeText, secureTextEntry, ...rest }) => {
  const focused = useSharedValue(0);

  useEffect(() => {
    focused.value = value && value.toString().length > 0 ? 1 : 0;
  }, [value]);

  const labelStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: withTiming(focused.value ? -20 : 0, { duration: 180 }) }, { scale: withTiming(focused.value ? 0.85 : 1, { duration: 180 }) }],
    color: withTiming(focused.value ? Colors.primary : Colors.textMuted, { duration: 200 }),
  }));

  return (
    <View style={[styles.wrapper]}>
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <View style={styles.inputBox}>
        <Animated.Text style={[styles.label as any, labelStyle]}>{label}</Animated.Text>
        <TextInput
          {...rest}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          style={[styles.input, style]}
          placeholder={focused.value ? "" : undefined}
          placeholderTextColor={Colors.textMuted}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  inputBox: {
    borderBottomWidth: 1.6,
    borderBottomColor: Colors.accent || "#B17A68",
    paddingTop: 6,
    paddingBottom: 6,
    paddingRight: 6,
    paddingLeft: 0,
  },
  label: {
    position: "absolute",
    left: 0,
    top: 8,
    fontSize: 16,
    color: Colors.textMuted,
    fontFamily: "serif",
  },
  input: {
    height: 44,
    fontSize: 16,
    color: Colors.textPrimary,
    paddingTop: 18,
  },
  icon: { position: "absolute", left: -36, top: 8 },
  error: { color: Colors.error, marginTop: 6, fontSize: 12 },
});
