import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
  Pressable,
} from "react-native";

const COLORS = {
  background: "#FFFFFF",
  pear: "#92A263",
  leaf: "#526837",
  text: "#3F3C36",
  loadingBarBg: "#526837",
  loadingBarFill: "#92A263",
};

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const LOADING_BAR_WIDTH = SCREEN_WIDTH * 0.7;

const OVAL_WIDTH_LOADING = 120;
const OVAL_HEIGHT_LOADING = 170;
const LOWER_HALF_HEIGHT = SCREEN_HEIGHT * 0.68;

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const loadingWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const fill = Animated.timing(loadingWidth, {
      toValue: 1,
      duration: 3200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    });
    fill.start(({ finished }) => {
      if (finished) setLoadingDone(true);
    });
  }, [loadingWidth]);

  const fillWidth = loadingWidth.interpolate({
    inputRange: [0, 1],
    outputRange: [0, LOADING_BAR_WIDTH],
  });

  if (loadingDone) {
    return (
      <View style={styles.authScreen}>
        <View style={styles.lowerHalf} />
        <View style={styles.authLeaf} pointerEvents="none" />
        <View style={styles.authButtonsWrap}>
          <View style={styles.authButtons}>
            <Pressable style={styles.authButton} onPress={() => {}}>
              <Text style={styles.authButtonText}>Sign In</Text>
            </Pressable>
            <Pressable style={[styles.authButton, styles.authButtonSpacer]} onPress={() => {}}>
              <Text style={styles.authButtonText}>Sign Up</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.pearContainer, { width: OVAL_WIDTH_LOADING + 40 }]}>
        <View style={[styles.pearBody, styles.loadingOval]} />
        <View style={styles.leaf} />
      </View>
      <Text style={styles.welcomeText}>Welcome To Pair'd</Text>
      <View style={styles.loadingBarTrack}>
        <Animated.View style={[styles.loadingBarFill, { width: fillWidth }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  pearContainer: {
    position: "relative",
    marginBottom: 24,
    alignItems: "center",
  },
  pearBody: {
    backgroundColor: COLORS.pear,
  },
  loadingOval: {
    width: OVAL_WIDTH_LOADING,
    height: OVAL_HEIGHT_LOADING,
    borderRadius: OVAL_WIDTH_LOADING / 2,
  },
  leaf: {
    position: "absolute",
    top: -4,
    right: 6,
    width: 26,
    height: 16,
    borderTopLeftRadius: 13,
    borderBottomLeftRadius: 13,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
    backgroundColor: COLORS.leaf,
    transform: [{ rotate: "-28deg" }],
  },
  welcomeText: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 32,
    textAlign: "center",
  },
  loadingBarTrack: {
    width: LOADING_BAR_WIDTH,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.loadingBarBg,
    overflow: "hidden",
  },
  loadingBarFill: {
    height: "100%",
    borderRadius: 5,
    backgroundColor: COLORS.loadingBarFill,
  },
  authScreen: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "flex-end",
  },
  lowerHalf: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: LOWER_HALF_HEIGHT,
    backgroundColor: COLORS.pear,
    borderTopLeftRadius: SCREEN_WIDTH,
    borderTopRightRadius: SCREEN_WIDTH,
  },
  authLeaf: {
    position: "absolute",
    top: SCREEN_HEIGHT - LOWER_HALF_HEIGHT - 15,
    right: SCREEN_WIDTH * 0.10,
    width: 60,
    height: 30,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: COLORS.leaf,
    transform: [{ rotate: "-35deg" }],
  },
  authButtonsWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: LOWER_HALF_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: LOWER_HALF_HEIGHT * 0.35,
  },
  authButtons: {
    alignItems: "center",
    justifyContent: "center",
  },
  authButton: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 999,
    minWidth: 160,
    alignItems: "center",
  },
  authButtonSpacer: {
    marginTop: 14,
  },
  authButtonText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "700",
  },
});
