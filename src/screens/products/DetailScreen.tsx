import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, ActivityIndicator } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import MainLayout from "../../layout/MainLayout";
import { useThemeColors } from "../../providers/ThemeColors";
import api from "@/utils/api";
import { AppNavigationParamList } from "@/types/app-navigation";

export default function DetailProductScreen() {
  const colors = useThemeColors();
  const route = useRoute<RouteProp<AppNavigationParamList, "DetailProduct">>();
  const { IdProduct } = route.params;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/products/${IdProduct}`);
      setProduct(res.data);
      setError(null);
    } catch (err) {
      setError("Terjadi kesalahan saat memuat produk 😢");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [IdProduct]);

  return (
    <MainLayout title="Detail Product" showBackButton hideNavbar>
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow p-4"
        style={{ backgroundColor: colors.background }}
      >
        {loading && (
          <View className="flex-1 justify-center items-center py-20">
            <ActivityIndicator size="large" color={colors.accent} />
            <Text className="mt-2" style={{ color: colors.disabledText }}>
              Memuat detail produk...
            </Text>
          </View>
        )}

        {!loading && error && (
          <View className="flex-1 justify-center items-center py-20">
            <Text
              className="text-center"
              style={{ color: colors.red }}
            >
              {error}
            </Text>
          </View>
        )}

        {!loading && product && (
          <View>
            <Image
              source={{ uri: product.thumbnail }}
              className="w-full h-64 rounded-xl mb-4"
              style={{ backgroundColor: colors.surface }}
              resizeMode="cover"
            />

            <Text
              className="text-2xl font-bold mb-1"
              style={{ color: colors.text }}
            >
              {product.title}
            </Text>

            <Text
              className="text-lg font-semibold mb-3"
              style={{ color: colors.accent }}
            >
              Rp {product.price.toLocaleString("id-ID")}
            </Text>

            <Text
              className="text-base leading-6 mb-5"
              style={{ color: colors.text }}
            >
              {product.description}
            </Text>

            <View className="gap-1.5">
              <Text style={{ color: colors.text }}>
                <Text className="font-semibold">Kategori:</Text> {product.category}
              </Text>
              <Text style={{ color: colors.text }}>
                <Text className="font-semibold">Brand:</Text> {product.brand}
              </Text>
              <Text style={{ color: colors.text }}>
                <Text className="font-semibold">Rating:</Text> {product.rating} ⭐
              </Text>
              <Text style={{ color: colors.text }}>
                <Text className="font-semibold">Stok:</Text> {product.stock}
              </Text>
            </View>

            {product.tags?.length > 0 && (
              <View className="flex-row flex-wrap mt-3">
                {product.tags.slice(0, 3).map((tag: string, i: number) => (
                  <View
                    key={i}
                    className="rounded-md px-2 py-1 mr-1.5 mb-1.5"
                    style={{ backgroundColor: colors.disabledBg }}
                  >
                    <Text
                      className="text-xs"
                      style={{ color: colors.disabledText }}
                    >
                      #{tag}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </MainLayout>
  );
}
