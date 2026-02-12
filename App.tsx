import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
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

type AuthPanel = null | "sign-in" | "sign-up";

type SignUpRole = "creator" | "user";

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [authPanel, setAuthPanel] = useState<AuthPanel>(null);
  const [signUpRole, setSignUpRole] = useState<SignUpRole>("creator");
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

  if (loadingDone && (authPanel === "sign-in" || authPanel === "sign-up")) {
    return (
      <View style={styles.panelScreen}>
        <Pressable style={styles.backButton} onPress={() => setAuthPanel(null)}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>
        {authPanel === "sign-up" && (
          <View style={styles.roleToggleWrap}>
            <View style={styles.roleToggle}>
              <Pressable
                style={[styles.roleTab, signUpRole === "creator" && styles.roleTabActive]}
                onPress={() => setSignUpRole("creator")}
              >
                <Text style={[styles.roleTabText, signUpRole === "creator" && styles.roleTabTextActive]}>Creator</Text>
              </Pressable>
              <Pressable
                style={[styles.roleTab, signUpRole === "user" && styles.roleTabActiveUser]}
                onPress={() => setSignUpRole("user")}
              >
                <Text style={[styles.roleTabTextUser, signUpRole === "user" && styles.roleTabTextActiveUser]}>User</Text>
              </Pressable>
            </View>
          </View>
        )}
        <View style={styles.panelGreen} />
        <View style={styles.panelContent}>
          <Text style={styles.panelTitle}>{authPanel === "sign-in" ? "Sign In" : "Sign Up"}</Text>
          {authPanel === "sign-in" ? (
            <>
              <TextInput style={styles.panelInput} placeholder="Username" placeholderTextColor="#9ca3af" />
              <TextInput style={[styles.panelInput, styles.panelInputSpacer]} placeholder="Password" placeholderTextColor="#9ca3af" secureTextEntry />
            </>
          ) : (
            <>
              <TextInput style={styles.panelInput} placeholder="Email Address" placeholderTextColor="#9ca3af" keyboardType="email-address" />
              <TextInput style={[styles.panelInput, styles.panelInputSpacer]} placeholder="Username" placeholderTextColor="#9ca3af" />
              <TextInput style={[styles.panelInput, styles.panelInputSpacer]} placeholder="Password" placeholderTextColor="#9ca3af" secureTextEntry />
              <TextInput style={[styles.panelInput, styles.panelInputSpacer]} placeholder="Confirm Password" placeholderTextColor="#9ca3af" secureTextEntry />
              <TextInput style={[styles.panelInput, styles.panelInputSpacer]} placeholder="Student Email" placeholderTextColor="#9ca3af" keyboardType="email-address" />
            </>
          )}
          <Pressable style={styles.panelSubmit}>
            <Text style={styles.panelSubmitText}>{authPanel === "sign-in" ? "Sign In" : "Create Account"}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (loadingDone) {
    return (
      <View style={styles.authScreen}>
        <View style={styles.lowerHalf} />
        <View style={styles.authLeaf} pointerEvents="none" />
        <View style={styles.authButtonsWrap}>
          <View style={styles.authButtons}>
            <Pressable style={styles.authButton} onPress={() => setAuthPanel("sign-in")}>
              <Text style={styles.authButtonText}>Sign In</Text>
            </Pressable>
            <Pressable style={[styles.authButton, styles.authButtonSpacer]} onPress={() => setAuthPanel("sign-up")}>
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
  panelScreen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backButton: {
    position: "absolute",
    top: 56,
    left: 20,
    zIndex: 10,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "600",
  },
  panelGreen: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: SCREEN_WIDTH * 0.88,
    height: SCREEN_HEIGHT * 0.78,
    backgroundColor: COLORS.leaf,
    borderTopLeftRadius: 320,
  },
  panelContent: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: SCREEN_WIDTH * 0.88,
    height: SCREEN_HEIGHT * 0.78,
    paddingHorizontal: 32,
    paddingTop: 48,
    paddingBottom: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  panelTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 28,
  },
  panelInput: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: COLORS.text,
  },
  panelInputSpacer: {
    marginTop: 14,
  },
  panelSubmit: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  panelSubmitText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "700",
  },
  roleToggleWrap: {
    position: "absolute",
    top: 96,
    left: 20,
    zIndex: 10,
  },
  roleToggle: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    padding: 4,
  },
  roleTab: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 999,
  },
  roleTabActive: {
    backgroundColor: COLORS.leaf,
  },
  roleTabActiveUser: {
    backgroundColor: COLORS.leaf,
  },
  roleTabText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "600",
  },
  roleTabTextActive: {
    color: "#FFFFFF",
  },
  roleTabTextUser: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "600",
  },
  roleTabTextActiveUser: {
    color: "#FFFFFF",
  },
});
