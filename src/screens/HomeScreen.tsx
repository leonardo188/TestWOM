import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import MainLayout from "../layout/MainLayout";
import { useThemeColors } from "../providers/ThemeColors";
import { decodePayload } from "../services/auth";
import { getToken } from "../utils/storage";
import api from "../utils/api";
import { navigate } from "../navigation/AppNavigator";
import { ErrorModal } from "@/components/modal";
import ProductCard from "@/components/products/card";
import Input from "@/components/Input";

export default function HomeScreen() {
  const colors = useThemeColors();

  const [email, setEmail] = useState<string | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const sortBy = "title";
  const order = "asc";

  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        if (!token) return;
        const payload = await decodePayload(token);
        setEmail(payload?.email || null);
      } catch (err) {
        console.error("Failed to decode token:", err);
      }
    })();
  }, []);

  const fetchProducts = useCallback(
    async (limitValue = limit, append = false) => {
      try {
        if (!append) setLoading(true);
        setError(null);

        const res = await api.get(
          `/products?limit=${limitValue}&sortBy=${sortBy}&order=${order}`
        );

        const newProducts = res.data.products || [];

        setProducts((prev) => {
          if (!append) return newProducts;
          const merged = [...prev, ...newProducts];
          const unique = merged.filter(
            (item, index, self) =>
              self.findIndex((p) => p.id === item.id) === index
          );
          return unique;
        });

        setTotal(res.data.total || 0);
      } catch {
        setError("Failed to load data from server.");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [limit]
  );

  const fetchSearch = useCallback(async () => {
    const query = searchQuery.trim();
    if (!query) {
      setIsSearching(false);
      setLimit(10);
      fetchProducts(10);
      return;
    }

    try {
      setLoading(true);
      setIsSearching(true);
      const res = await api.get(`/products/search?q=${query}`);
      setProducts(res.data.products || []);
      setTotal(res.data.total || 0);
    } catch {
      setError("Failed to search data.");
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    fetchProducts();
    setSearchQuery("");
  }, []);

  const handleLoadMore = async () => {
    if (isSearching || loadingMore || products.length >= total) return;
    const newLimit = limit + 10;
    setLimit(newLimit);
    setLoadingMore(true);
    fetchProducts(newLimit, true);
  };

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    setSearchQuery("");
    setIsSearching(false);
    await fetchProducts();
    setRefreshing(false);
  }, []);

  const renderEmptyList = () => (
    <View className="flex-1 justify-center items-center py-20">
      <Text
        className="text-lg font-semibold text-center"
        style={{ color: colors.disabledText }}
      >
        Tidak ada produk ditemukan 😢
      </Text>
      <Text
        className="text-center mt-1 text-[13px]"
        style={{ color: colors.disabledText }}
      >
        Coba ubah kata kunci pencarian atau tarik ke bawah untuk memuat ulang.
      </Text>
    </View>
  );

  const renderFooter = () => {
    if (loadingMore)
      return (
        <View className="justify-center items-center py-6">
          <ActivityIndicator size="small" color={colors.accent} />
          <Text style={{ color: colors.disabledText, marginTop: 4 }}>
            Loading more...
          </Text>
        </View>
      );

    if (products.length >= total && products.length > 0)
      return (
        <Text
          className="text-center my-2"
          style={{ color: colors.disabledText }}
        >
          All products loaded
        </Text>
      );

    return null;
  };

  return (
    <MainLayout title={`Welcome${email ? `, ${email}` : ""}`}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 px-4 pb-4"
        style={{ backgroundColor: colors.background }}
      >
        <View className="items-center my-2">
          <Text className="text-3xl font-bold" style={{ color: colors.text }}>
            Product List
          </Text>
        </View>

        <View className="my-2">
          <Input
            label="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={fetchSearch}
            rightIcon="Search"
            onRightPress={fetchSearch}
            type="text"
          />
        </View>

        {loading ? (
          <View className="flex-1 justify-center items-center py-10">
            <ActivityIndicator size="large" color={colors.accent} />
            <Text className="mt-2" style={{ color: colors.disabledText }}>
              Loading products...
            </Text>
          </View>
        ) : (
          <FlatList
            data={products}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            renderItem={({ item }) => (
              <ProductCard
                item={item}
                onPress={() =>
                  navigate("DetailProduct", { IdProduct: item.id })
                }
              />
            )}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
                tintColor={colors.accent}
              />
            }
            showsVerticalScrollIndicator={false}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={!loading && renderEmptyList()}
            ListFooterComponent={renderFooter()}
          />
        )}

        <ErrorModal
          visible={!!error}
          message={error ?? "Something went wrong, please try again."}
          onClose={() => setError(null)}
        />
      </KeyboardAvoidingView>
    </MainLayout>
  );
}
