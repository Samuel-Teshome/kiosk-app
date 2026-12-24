import { ThemedView } from "@/components/ThemedView";
import { useColorScheme } from "@/hooks/useColorScheme";
import { AntDesign, FontAwesome, MaterialIcons } from "@expo/vector-icons";
// import Constants from "expo-constants";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import CustomDropdown2 from "../../components/CustomDropDown2";
import HeaderBar from "../../components/HeaderBar";
export default function Gsma() {
  const { i18n, t } = useTranslation();
  const languageValue = i18n.resolvedLanguage || i18n.language;
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { width, height } = useWindowDimensions();
  const isMobile = width < 480;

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
  const [form, setForm] = useState({
    language:
      languageValue == "om"
        ? 1
        : languageValue == "am"
          ? 2
          : languageValue == "en"
            ? 3
            : languageValue == "ti"
              ? 5
              : 2,
    category: "",
    subjectArea: "",
  });

  const [languages, setLanguages] = useState([]);
  const [open, setOpen] = useState(false);

  const [contents, setContents] = useState([]);
  const [amharicTitle, setAmharicTitle] = useState("");
  const [englishTitle, setEnglishTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [isPlayerVisible, setPlayerVisible] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");

  const handleDropdownChange = (fieldName) => (callback) => {
    const selectedValue = callback(form[fieldName]);

    setForm((prevForm) => ({
      ...prevForm,
      language: selectedValue,
    }));
  };

  const fetchConents = async (nextPage = 1) => {
    if (nextPage > totalPages) return;
    const limit = 10;
    fetch(`${BASE_URL}/api/gsma?page=${nextPage}&limit=${limit}`)
      .then((res) => res.json())
      .then((json) => {
        setLoading(false);
        setPage(nextPage);
        setTotalPages(json.totalPages);
        for (const item of json.data) {
          var fileUrl = `${BASE_URL}/` + item.filePath;
          var imageUrl = `${BASE_URL}/` + item.thumbNailPath;
          const processed = {
            ...item,
            fileUrl: fileUrl,
            imageUrl: imageUrl,
          };
          setContents((prev) => [...prev, processed]);
        }
      })
      .catch((error) => {
        console.error("API Error:", error);
        setLoading(false);
      });
  };

  const fetchMore = () => {
    if (!loading && page < totalPages) {
      filterData("FETCHMORE", form.language, page + 1);
    }
  };

  const getLanguageId = (languageValue) => {
    switch (languageValue) {
      case "en":
        return 3;
      case "am":
        return 2;
      case "om":
        return 1;
      case "ti":
        return 5;
      default:
        return 0;
    }
  };

  useEffect(() => {
    const languageCode = getLanguageId(languageValue);

    setForm((prevForm) => ({
      ...prevForm,
      language: languageCode,
    }));

    filterData("Clicked", languageCode);

    fetch(`${BASE_URL}/api/languages`)
      .then((res) => res.json())
      .then((json) => {
        setLoading(false);
        // setLanguages([]);
        setLanguages(json);
        // for (const item of json) {
        //   const processed = {
        //     label: item.name,
        //     value: item.id,
        //   };

        //   setLanguages((prev) => [...prev, processed]);
        // }
      })
      .catch((error) => {
        console.error("API Error:", error);
        setLoading(false);
      });

    // fetchConents();
  }, [languageValue]);

  const filterData = async (
    event,
    languageId = form.language,
    nextPage = 1,
  ) => {
    if (event != "FETCHMORE") {
      setContents([]);
    }

    if (nextPage > totalPages) return;
    const limit = 10;
    fetch(
      `${BASE_URL}/api/gsma/filter?languageId=${languageId}&page=${nextPage}&limit=${limit}`,
    )
      .then((res) => res.json())
      .then((json) => {
        setLoading(false);
        setPage(nextPage);
        setTotalPages(json.totalPages);

        for (const item of json.data) {
          var fileUrl = `${BASE_URL}/` + item.filePath;
          var imageUrl = `${BASE_URL}/` + item.thumbNailPath;
          const processed = {
            ...item,
            fileUrl: fileUrl,
            imageUrl: imageUrl,
          };
          setContents((prev) => [...prev, processed]);
        }
      })
      .catch((error) => {
        console.error("API Error:", error);
        setLoading(false);
      });
  };

  if (loading) {
    return <ActivityIndicator />;
  }

  return (
    <ThemedView style={{ flex: 1 }}>
      <HeaderBar />
      <View
        style={[
          styles.servicesCard,
          {
            flexDirection: isMobile ? "column" : "row",
            alignSelf: "center",
            justifyContent: "center",
            gap: 20,
            width: isMobile ? "90%" : "70%",
            height: isMobile ? 150 : 80,
            marginBottom: 5,
            marginTop: 10,
            backgroundColor: isDark ? "#323232" : "#F9F9F9",
            ShadowColor: isDark ? "white" : "black",
            boxShadow: isDark
              ? "0 4px 8px rgba(255, 255, 255, 0.5)"
              : "0 4px 8px rgba(0, 0, 0, 0.5)",
            borderWidth: isDark ? 1 : 0,
            borderColor: isDark ? "#5e5e5a" : "#e2e0d8",
          },
        ]}
      >
        <View style={{ flexDirection: "row", gap: 20 }}>
          <View>
            <CustomDropdown2
              title={t("advisory.modal.language")}
              items={languages}
              value={form.language}
              setValue={handleDropdownChange("language")}
              placeholder={t("header.language.select")}
              zIndex={3000}
              zIndexInverse={1000}
              listMode="MODAL"
              labelKey={"name"}
              modalAnimation="fade"
              maxHeight={150}
            />
          </View>
          <TouchableOpacity onPress={() => filterData("Clicked")}>
            <View
              style={[
                styles.btn,
                {
                  opacity: isDark ? 0.8 : 1,
                  backgroundColor: isDark ? "#333333" : "#138f49",
                  borderWidth: 1,
                  borderColor: isDark ? "#5e5e5a" : "#e2e0d8",
                },
              ]}
            >
              <Text style={styles.btnText}>{t("buttons.search")}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={contents}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        contentContainerStyle={styles.servicesCardContainer}
        renderItem={({ item: content }) => (
          <View
            style={[
              styles.servicesCard,
              {
                ShadowColor: isDark ? "white" : "black",
                boxShadow: isDark
                  ? "0 4px 8px rgba(255, 255, 255, 0.5)"
                  : "0 4px 8px rgba(0, 0, 0, 0.5)",
                backgroundColor: isDark ? "#323232" : "#F9F9F9",
                borderWidth: isDark ? 1 : 0,
                borderColor: isDark ? "#5e5e5a" : "#e2e0d8",
              },
            ]}
          >
            <View style={{ gap: 10 }}>
              <Text
                style={[
                  styles.serviceName,
                  { color: isDark ? "#fff" : "#009147" },
                ]}
                numberOfLines={1}
              >
                {content.titleAmharic}
              </Text>
              <Text
                style={[
                  styles.serviceName,
                  {
                    color: isDark ? "white" : "#91AC34",
                    opacity: isDark ? "0.6" : "1",
                  },
                ]}
                numberOfLines={1}
              >
                {content.titleEnglish}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                setPlayerVisible(true);
                setAmharicTitle(content.titleAmharic);
                setEnglishTitle(content.titleEnglish);
                setPdfUrl(`${BASE_URL}/${content.filePath}`);
              }}
            >
              <Image
                alt="App Logo"
                contentFit="contain"
                style={[styles.headerImg, { height: 200, width: 200 }]}
                source={{ uri: content.imageUrl }}
              />
            </TouchableOpacity>
            <View
              style={{
                flexDirection: "row",
                gap: 5,
                flexWrap: "wrap",
                position: "absolute",
                bottom: 5,
                right: 5,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  gap: 5,
                  borderWidth: 1,
                  alignSelf: "flex-end",
                  borderRadius: 10,
                  paddingHorizontal: 5,
                  paddingVertical: 5,
                  backgroundColor: isDark ? "#323232" : "#6FCCDD",
                  borderWidth: 1,
                  borderColor: isDark ? "#5e5e5a" : "#6FCCDD",
                }}
              >
                <FontAwesome
                  name="language"
                  size={11}
                  color={isDark ? "#fff" : "#625641"}
                  style={{ paddingTop: 1 }}
                />
                <Text
                  style={{
                    fontSize: 10,
                    fontFamily: "OutFit",
                    color: isDark ? "#fff" : "#625641",
                  }}
                >
                  {content.language}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  gap: 5,
                  borderWidth: 1,
                  alignSelf: "flex-end",
                  borderRadius: 10,
                  paddingHorizontal: 5,
                  paddingVertical: 5,
                  backgroundColor: isDark ? "#323232" : "#6FCCDD",
                  borderWidth: 1,
                  borderColor: isDark ? "#5e5e5a" : "#6FCCDD",
                }}
              >
                {content.type === "PDF" ? (
                  <MaterialIcons
                    name="picture-as-pdf"
                    size={16}
                    color={isDark ? "#fff" : "#625641"}
                  />
                ) : (
                  <MaterialIcons
                    name="audiotrack"
                    size={16}
                    color={isDark ? "#fff" : "#625641"}
                  />
                )}
              </View>
            </View>
          </View>
        )}
        onEndReached={fetchMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? <ActivityIndicator size="small" color="#0000ff" /> : null
        }
        ListEmptyComponent={
          <Text
            style={[styles.headerText, { color: isDark ? "white" : "#102714" }]}
          >
            {t("home.nocontent")}
          </Text>
        }
      />

      <Modal visible={isPlayerVisible} animationType="slide">
        <Pressable
          onPress={() => setPlayerVisible(false)}
          style={styles.closeButton}
        >
          <AntDesign name="closecircle" size={24} color="red" />
        </Pressable>
        {Platform.OS === "web" ? (
          <iframe
            src={pdfUrl}
            style={{ width: "100%", height: "100%", border: "none" }}
          />
        ) : (
          <WebView source={{ uri: pdfUrl }} style={{ flex: 1 }} />
        )}
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    justifyContent: "center",
  },
  headerImg: {
    width: 350,
    height: 150,
    alignSelf: "center",
  },
  headerText: {
    fontSize: 40,
    fontFamily: "OutFitBold",
    marginVertical: 10,
  },
  servicesCardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingTop: 20,
    gap: 20,
  },
  servicesCard: {
    height: 300,
    // height: "100%",
    width: 300,
    // backgroundColor: "#F9F9F9",
    // marginHorizontal: 20,
    // padding: 15,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 15,
    ShadowColor: "black",
    ShadowOffset: { width: 0, height: 30 },
    ShadowRadius: 10,
    ShadowOpacity: 0.1,
    elevation: 5,
    // boxShadow: "0 4px 8px rgba(0, 0, 0, 0.5)",
    marginBottom: 20,
    gap: 10,
    // borderWidth: 1,
  },
  serviceName: {
    fontSize: 20,
    fontFamily: "OutFit",
    color: "#102714",
  },
  closeButton: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10,
  },
  /** Button */
  btn: {
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "rgba(19, 143, 73, 0.74)",
  },
  btnText: {
    fontSize: 20,
    fontWeight: "500",
    fontFamily: "OutFitBold",
    color: "#ffffff",
  },
});
