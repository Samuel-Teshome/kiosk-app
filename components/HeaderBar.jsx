import atiLogoImgdark from "@/assets/images/ati-logo-dark.png";
import atiLogoImgMobile from "@/assets/images/ati-logo-mobile.png";
import atiLogoImg from "@/assets/images/ati-logo.png";
import moaLogoImgMobile from "@/assets/images/moa-logo-mobile.png";
import moaLogoImg from "@/assets/images/moa-logo.png";
import { useColorScheme } from "@/hooks/useColorScheme";
import { FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";
// import Constants from "expo-constants";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { ColorBar3 } from "./ColorBar";
import LanguageSelector from "./LanguageSelector";

const HeaderBar = () => {
  const { t } = useTranslation();
  const { width, height } = useWindowDimensions();
  const isMobile = width < 480;
  const isTablet = width >= 480 && width < 1024;
  const isDesktop = width >= 1024;
  const scaleFont = (size) => (width / 375) * size;
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [atLeastOneUser, setAtLeastOneUser] = useState();

  // const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;
  const hostname = window.location.hostname;
  // const port = 3000;
  const port =
    hostname === "localhost" || hostname === "127.0.0.1" ? ":3000" : "";
  const protocol = window.location.protocol;
  const BASE_URL = `${protocol}//${hostname}${port}`;
  // console.log("Window: ", window);
  // console.log("Location: ", window.location);
  // console.log("Protocol: ", protocol);
  // console.log("Hostname: ", hostname);
  // console.log("API URL: ", BASE_URL);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/users`)
      .then((res) => res.json())
      .then((json) => {
        setLoading(false);
        if (json.length > 0) {
          setAtLeastOneUser(true);
        } else {
          setAtLeastOneUser(false);
        }
      })
      .catch((error) => {
        console.error("API Error:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <ActivityIndicator />;
  }

  return (
    <View style={{ paddingBottom: 10 }}>
      <View
        style={{
          //   flexDirection: isMobile ? "row" : "column",
          //   alignItems: "center",
          //   justifyContent: "center",
          //   position: "relative",
          //   width: "100%",
          //   paddingHorizontal: 16,
          // borderWidth: 1,
          marginBottom: isMobile ? 0 : 10,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            // flexDirection: isMobile ? "column" : "row",
            justifyContent: "center",
            alignItems: "center",
            gap: isMobile ? 0 : 40,
            // alignItems: "center",
            // gap: 150,
          }}
        >
          <Image
            alt="App Logo"
            // contentFit="contain"
            // style={[styles.headerImg, { height: 150 }]}
            resizeMode="contain"
            style={[
              styles.headerImg,
              {
                width: isMobile ? "20%" : "20%",
                height: isMobile ? "60%" : 100,
              },
            ]}
            source={isMobile ? moaLogoImgMobile : moaLogoImg}
            // source={moaLogoImg}
          />
          <Text
            style={[
              styles.headerText,
              {
                color: isDark ? "white" : "#102714",
                fontSize: isMobile ? 30 : 40,
              },
            ]}
          >
            {t("header.title")}
          </Text>
          <Image
            alt="App Logo"
            // contentFit="contain"
            // style={[styles.headerImg, { height: 150 }]}
            resizeMode="contain"
            style={[
              styles.headerImg,
              {
                width: isMobile ? "20%" : "20%",
                height: isMobile ? "60%" : 100,
              },
            ]}
            // source={atiLogoImg}
            source={
              isMobile ? atiLogoImgMobile : isDark ? atiLogoImgdark : atiLogoImg
            }
          />
        </View>

        <View
          style={{
            position: "absolute",
            right: 16,
            top: 16,
            flexDirection: "row",
            alignSelf: "flex-end",
            gap: 20,
          }}
        >
          <TouchableOpacity
            onPress={() => router.replace("/login")}
            title={t("header.tooltip.administration")}
          >
            <MaterialCommunityIcons
              name="database-cog-outline"
              size={24}
              color={isDark ? "white" : "black"}
              style={{ opacity: "0.5" }}
            />
          </TouchableOpacity>
          {!atLeastOneUser && (
            <TouchableOpacity
              onPress={() => router.push("/register")}
              title={t("header.tooltip.register")}
            >
              <FontAwesome
                name="user-plus"
                size={24}
                color={isDark ? "white" : "black"}
                style={{ opacity: "0.5" }}
              />
            </TouchableOpacity>
          )}

          <LanguageSelector />
        </View>
      </View>
      <ColorBar3 />
    </View>
  );
};

export default HeaderBar;

const styles = StyleSheet.create({
  headerImg: {
    alignSelf: "center",
  },
  headerText: {
    fontFamily: "OutFitBold",
    marginVertical: 10,
  },
});
