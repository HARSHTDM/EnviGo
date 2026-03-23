import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";

const MapScreen: React.FC = () => {
  return (
    <View style={styles.container}>

      {/* 🗺️ MAP BACKGROUND */}
      <Image
        source={require("../../assets/images/emap.png")}
        style={styles.map}
      />

      {/* 🔍 SEARCH BAR */}
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          placeholder="Search Your Charger"
          placeholderTextColor="#777"
          style={styles.input}
        />
      </View>

      {/* 📦 BOTTOM SHEET */}
      <View style={styles.bottomSheet}>

        {/* HEADER */}
        <View style={styles.sheetHeader}>
          <View>
            <Text style={styles.sheetTitle}>
              Select Your Near by Charging Station
            </Text>
            <Text style={styles.sheetSub}>
              and start your journey Now!
            </Text>
          </View>

          <TouchableOpacity style={styles.closeBtn}>
            <Text>←</Text>
          </TouchableOpacity>
        </View>

        {/* LIST ITEM 1 */}
        <View style={styles.station}>
          <View>
            <Text style={styles.stationTitle}>
              Tata Power Charging Station
            </Text>
            <Text style={styles.stationSub}>0.5 km away</Text>
            <Text style={styles.stationSub}>Fast 2     Slow 3</Text>
          </View>

          <TouchableOpacity style={styles.directionBtn}>
            <Text style={styles.directionText}>Direction</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* LIST ITEM 2 */}
        <View style={styles.station}>
          <View>
            <Text style={styles.stationTitle}>
              EVRE Charging Station
            </Text>
            <Text style={styles.stationSub}>1.2 km away</Text>
            <Text style={styles.stationSub}>Fast 2</Text>
          </View>

          <TouchableOpacity style={styles.directionBtn}>
            <Text style={styles.directionText}>Direction</Text>
          </TouchableOpacity>
        </View>

        {/* FILTERS */}
        <View style={styles.filters}>
          <TouchableOpacity style={styles.filterBtn}>
            <Text>Distance</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text>Available</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text>Any plugs</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDEDE8",
  },

  /* MAP */
  map: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  /* SEARCH */
  searchBox: {
    position: "absolute",
    top: 50,
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingHorizontal: 12,
    height: 50,
    elevation: 4,
  },

  searchIcon: {
    marginRight: 8,
  },

  input: {
    flex: 1,
  },

  /* BOTTOM SHEET */
  bottomSheet: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 16,
  },

  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  sheetTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  sheetSub: {
    fontSize: 12,
    color: "#666",
  },

  closeBtn: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 6,
  },

  /* STATION */
  station: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  stationTitle: {
    fontWeight: "600",
  },

  stationSub: {
    fontSize: 12,
    color: "#555",
  },

  directionBtn: {
    backgroundColor: "#A3E635",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  directionText: {
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 10,
  },

  /* FILTERS */
  filters: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  filterBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
});