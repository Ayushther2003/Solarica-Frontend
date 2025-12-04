import {
  CommonActions,
  StackActions,
  createNavigationContainerRef,
} from "@react-navigation/native";

export const navigationRef = createNavigationContainerRef();

// -----------------------------------------------------
// 🛡 Safe helper → prevents repetitive checks
// -----------------------------------------------------
const runIfReady = (callback: () => void) => {
  if (navigationRef.isReady()) callback();
  else console.warn("⏳ Navigation not ready yet");
};

// -----------------------------------------------------
// 📌 Navigate
// -----------------------------------------------------
export const navigate = (name: string, params?: object) => {
  runIfReady(() => {
    navigationRef.dispatch(CommonActions.navigate(name, params));
  });
};

// -----------------------------------------------------
// 📌 Replace
// -----------------------------------------------------
export const replace = (name: string, params?: object) => {
  runIfReady(() => {
    navigationRef.dispatch(StackActions.replace(name, params));
  });
};

// -----------------------------------------------------
// 📌 Reset & Navigate
// -----------------------------------------------------
export const resetAndNavigate = (name: string, params?: object) => {
  runIfReady(() => {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name, params }],
      })
    );
  });
};

// -----------------------------------------------------
// 📌 Push
// -----------------------------------------------------
export const push = (name: string, params?: object) => {
  runIfReady(() => {
    navigationRef.dispatch(StackActions.push(name, params));
  });
};

// -----------------------------------------------------
// 📌 Go Back
// -----------------------------------------------------
export const goBack = () => {
  runIfReady(() => {
    navigationRef.goBack();
  });
};
