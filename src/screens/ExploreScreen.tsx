
import React, { useCallback, useMemo, useState } from "react";
import {
  RefreshControl,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import type { SpaceFilter, StudySpace } from "../types/studySpace";
import type { ExploreScreenProps } from "../types/screenProps";

import { getBestMatch, hasOpenSlot } from "../utils/helpers";
import { SpaceCard } from "../components/SpaceCard";
import { FilterChip } from "../components/FilterChip";

const FILTERS: SpaceFilter[] = [
  "All",
  "Quiet",
  "Group",
  "Open now",
  "Favorites",
];

type SpaceRow = StudySpace[];

export default function ExploreScreen({
  navigation,
  spaces,
  favorites,
  toggleFavorite,
}: ExploreScreenProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<SpaceFilter>("All");
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const { width } = useWindowDimensions();
  const isWide = width >= 600;

  // Refresh the displayed refresh time.
  const refresh = useCallback(() => {
    setRefreshing(true);
    setLastRefreshed(new Date());
    setRefreshing(false);
  }, []);

  // Update the refresh time whenever Explore is opened.
  useFocusEffect(
    useCallback(() => {
      setLastRefreshed(new Date());
    }, [])
  );

  // Search and filter study spaces.
  const filteredSpaces = useMemo(() => {
    const query = search.trim().toLowerCase();

    return spaces.filter((space) => {
      const matchesSearch =
        !query ||
        space.name.toLowerCase().includes(query) ||
        space.building.toLowerCase().includes(query) ||
        space.floor.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" ||
        (filter === "Quiet" && space.type === "Quiet") ||
        (filter === "Group" && space.type === "Group") ||
        (filter === "Open now" && hasOpenSlot(space)) ||
        (filter === "Favorites" && favorites.includes(space.id));

      return matchesSearch && matchesFilter;
    });
  }, [spaces, search, filter, favorites]);

  // Find the recommended study space.
  const bestMatch = useMemo(
    () => getBestMatch(filteredSpaces),
    [filteredSpaces]
  );

  // Group study spaces by building and arrange them into columns.
  const sections = useMemo(() => {
    const grouped = new Map<string, StudySpace[]>();

    filteredSpaces.forEach((space) => {
      const current = grouped.get(space.building) ?? [];
      grouped.set(space.building, [...current, space]);
    });

    return Array.from(grouped.entries()).map(
      ([title, spacesInBuilding]) => {
        const rows: SpaceRow[] = [];
        const columns = isWide ? 2 : 1;

        for (
          let index = 0;
          index < spacesInBuilding.length;
          index += columns
        ) {
          rows.push(
            spacesInBuilding.slice(index, index + columns)
          );
        }

        return {
          title,
          data: rows,
        };
      }
    );
  }, [filteredSpaces, isWide]);

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top"]}
    >
      {/* SCREEN HEADER */}
      <View style={styles.header}>
        <Text style={styles.heading}>
          Find Your StudySpot
        </Text>

        <Text style={styles.subheading}>
          Discover a space that fits your study needs.
        </Text>

        {/* SEARCH BAR */}
        <View style={styles.searchBox}>
          <Ionicons
            name="search"
            size={19}
            color="#888888"
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search spaces or buildings..."
            placeholderTextColor="#999999"
            style={styles.searchInput}
            returnKeyType="search"
          />

          {search.length > 0 && (
            <Pressable
              onPress={() => setSearch("")}
              hitSlop={8}
            >
              <Text style={styles.clear}>Clear</Text>
            </Pressable>
          )}
        </View>

        {/* FILTER OPTIONS */}
        <View style={styles.filters}>
          {FILTERS.map((item) => (
            <FilterChip
              key={item}
              label={item}
              selected={filter === item}
              onPress={() => setFilter(item)}
            />
          ))}
        </View>

        <Text style={styles.refreshed}>
          Last refreshed: {lastRefreshed.toLocaleTimeString()}
        </Text>
      </View>

      {/* BEST MATCH RECOMMENDATION */}
      {bestMatch ? (
        <View style={styles.bestMatch}>
          <View style={styles.bestIcon}>
            <Ionicons
              name="sparkles"
              size={20}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.bestInfo}>
            <Text style={styles.bestTitle}>
              Best Match for You
            </Text>

            <Text
              style={styles.bestName}
              numberOfLines={1}
            >
              {bestMatch.name}
            </Text>

            <Text style={styles.bestSub}>
              Available slot • {bestMatch.type} space
            </Text>
          </View>

          <Pressable
            onPress={() =>
              navigation.navigate("SpaceDetails", {
                spaceId: bestMatch.id,
              })
            }
            style={styles.viewButton}
            hitSlop={8}
          >
            <Text style={styles.viewText}>View</Text>
            <Ionicons
              name="chevron-forward"
              size={15}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      ) : null}

      {/* STUDY SPACE LIST */}
      <SectionList<SpaceRow>
        sections={sections}
        keyExtractor={(row) =>
          row.map((space) => space.id).join("-")
        }
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor="#1A1751"
          />
        }
        contentContainerStyle={styles.listContent}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>
            {section.title}
          </Text>
        )}
        renderItem={({ item: row }) => (
          <View style={styles.cardRow}>
            {row.map((space) => (
              <View
                key={space.id}
                style={
                  isWide
                    ? styles.twoColumn
                    : styles.oneColumn
                }
              >
                <SpaceCard
                  space={space}
                  isFavorite={favorites.includes(space.id)}
                  onPress={() =>
                    navigation.navigate("SpaceDetails", {
                      spaceId: space.id,
                    })
                  }
                  onToggleFavorite={() =>
                    toggleFavorite(space.id)
                  }
                />
              </View>
            ))}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="search-outline"
              size={42}
              color="#AAAAAA"
            />

            <Text style={styles.emptyTitle}>
              No study spaces found
            </Text>

            <Text style={styles.emptyText}>
              Try another search or filter.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7FB",
  },

  // HEADER
  header: {
    paddingHorizontal: 18,
    paddingTop: 10,
    backgroundColor: "#F7F7FB",
  },

  heading: {
    fontSize: 25,
    fontWeight: "900",
    color: "#1A1751",
    letterSpacing: -0.5,
  },

  subheading: {
    color: "#777777",
    fontSize: 13,
    marginTop: 5,
    marginBottom: 15,
  },

  // SEARCH
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: "#E6E5ED",
  },

  searchInput: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 9,
    color: "#222222",
    fontSize: 13,
  },

  clear: {
    color: "#1A1751",
    fontSize: 12,
    fontWeight: "700",
    padding: 6,
  },

  // FILTERS
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 13,
    rowGap: 8,
  },

  refreshed: {
    fontSize: 10,
    color: "#999999",
    marginTop: 9,
    marginBottom: 8,
  },

  // BEST MATCH
  bestMatch: {
    backgroundColor: "#1A1751",
    borderRadius: 15,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 18,
    marginTop: 8,
    marginBottom: 15,
    gap: 10,
  },

  bestIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#514D88",
    alignItems: "center",
    justifyContent: "center",
  },

  bestInfo: {
    flex: 1,
    minWidth: 0,
  },

  bestTitle: {
    color: "#DAD8FF",
    fontSize: 11,
    fontWeight: "700",
  },

  bestName: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    marginTop: 3,
  },

  bestSub: {
    color: "#DAD8FF",
    fontSize: 10,
    marginTop: 3,
  },

  viewButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 7,
    paddingLeft: 5,
  },

  viewText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },

  // STUDY SPACE LIST
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 30,
    flexGrow: 1,
  },

  sectionHeader: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1A1751",
    marginTop: 8,
    marginBottom: 10,
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  oneColumn: {
    width: "100%",
  },

  twoColumn: {
    width: "48.5%",
  },

  // EMPTY STATE
  empty: {
    alignItems: "center",
    justifyContent: "center",
    padding: 35,
  },

  emptyTitle: {
    color: "#1A1751",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 12,
  },

  emptyText: {
    color: "#888888",
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
  },
});
