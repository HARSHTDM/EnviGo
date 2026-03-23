import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function VehicleScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Text style={styles.backText}>{"<"}</Text>
        </TouchableOpacity>

        <View style={styles.logo}>
          <Text style={styles.logoText}>Envi</Text>
          <Text style={styles.logoTextWhite}>Go</Text>
        </View>
      </View>

      {/* TITLE */}
      <Text style={styles.title}>Add Your Vehicle</Text>

      {/* SEARCH BAR */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Enter vehicle name and model"
          placeholderTextColor="#888"
          style={styles.input}
        />
      </View>

      {/* VEHICLE LIST */}
      <VehicleCard
        name="Mahindra BE6"
        image={require("../assets/images/be6.png")}
        charging="6-8.7h"
        battery="59 kWh"
        power="228 bhp"
        type="SUV"
      />

      <VehicleCard
        name="Ola Roadster X"
        image={require("../assets/images/olabike.png")}
        charging="3.7h"
        battery="3.5 kWh"
        power="9.4 bhp"
        type="Roadster"
      />
    </ScrollView>
  );
}

/* ================= VEHICLE CARD ================= */

const VehicleCard = ({
  name,
  image,
  charging,
  battery,
  power,
  type,
}: any) => {
  return (
    <View style={styles.cardWrapper}>
      
      {/* VEHICLE IMAGE (FLOATING TOP CENTER) */}
      <Image source={image} style={styles.vehicleImage} />

      {/* CARD */}
      <View style={styles.card}>
        <Text style={styles.vehicleName}>{name}</Text>

        {/* FEATURES */}
        <View style={styles.featuresRow}>
          
          <FeatureItem
            title="Charging Time"
            value={charging}
            icon={require("../assets/images/chargingtime.png")}
          />
          
          <FeatureItem
            title="Battery Capacity"
            value={battery}
            icon={require("../assets/images/batterylife.png")}
          />
          
        </View>

        <View style={styles.featuresRow}>
          
          <FeatureItem
            title="Max Power"
            value={power}
            icon={require("../assets/images/maxpower.png")}
          />
          
          <FeatureItem
            title="Body Type"
            value={type}
            icon={require("../assets/images/bodytype.png")}
          />
        </View>

        {/* ADD BUTTON */}
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

/* ================= FEATURE ITEM ================= */

const FeatureItem = ({ title, value, icon }: any) => {
  return (
    <View style={styles.featureItem}>
      
      <Image source={icon} style={styles.icon} />

      <View>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureValue}>{value}</Text>
      </View>
    </View>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDEFEA",
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  backText: {
    fontSize: 18,
  },

  logo: {
    flexDirection: "row",
    backgroundColor: "#A6F14A",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  logoText: {
    color: "#fff",
    fontWeight: "bold",
  },

  logoTextWhite: {
    color: "#000",
    fontWeight: "bold",
  },

  title: {
    fontSize: 26,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 15,
  },

  searchBox: {
    backgroundColor:"#fff",
    borderWidth: 1,
    borderRadius: 36,
    paddingHorizontal: 15,
    paddingVertical: 6,
    marginBottom: 90,
  },

  input: {
    fontSize: 14,
  },

  /* CARD WRAPPER (IMPORTANT FOR FLOATING IMAGE) */
  cardWrapper: {
    marginBottom: 90,
    alignItems: "center",
  },

  vehicleImage: {
    width: "100%",
    height: 140,
    resizeMode: "contain",
    position: "absolute",
    top: -80,
    zIndex: 10,
  },

  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingTop: 70,
    paddingBottom: 20,
    paddingHorizontal: 15,
    elevation: 5,
  },

  vehicleName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },

  featuresRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
  },

  
  icon: {
    width: 22,
    height: 22,
    marginRight: 8,
    resizeMode: "contain",
  },

  featureTitle: {
    fontSize: 10,
    color: "#000",
    fontWeight: "600",

  },

  featureValue: {
    fontSize: 12,
  },

  addBtn: {
    marginTop: 15,
    backgroundColor: "#A6F14A",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    borderColor:"#000",
    borderWidth: 1,
  },

  addText: {
    fontWeight: "400",
    fontSize: 16,
  },
});