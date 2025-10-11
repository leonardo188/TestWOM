import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useThemeColors } from "../../providers/ThemeColors";
import { Star } from "lucide-react-native";

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  tags?: string[];
  thumbnail: string;
  meta?: { updatedAt?: string };
};

type Props = {
  item: Product;
  onPress: () => void;
};

export default function ProductCard({ item, onPress }: Props) {
  const colors = useThemeColors();

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      className="flex-row rounded-2xl overflow-hidden mx-4 my-2"
      style={{
        backgroundColor: colors.surface,
        shadowColor: colors.text,
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
        elevation: 2,
      }}
    >
      <View
        style={{
          width: 4,
          backgroundColor: colors.accent,
        }}
      />

      <Image
        source={{ uri: item.thumbnail }}
        className="w-24 h-24 rounded-lg m-3"
        style={{ backgroundColor: colors.disabledBg }}
        resizeMode="cover"
      />

      <View className="flex-1 pr-3 py-3">
        <Text
          numberOfLines={1}
          className="font-bold text-base tracking-tight"
          style={{ color: colors.text }}
        >
          {item.title}
        </Text>

        <Text
          numberOfLines={2}
          className="text-sm mt-0.5 leading-snug"
          style={{ color: colors.disabledText }}
        >
          {item.description}
        </Text>

        <View className="flex-row items-center mt-1">
          <Star size={14} color={colors.accent} fill={colors.accent} />
          <Text
            className="text-[13px] ml-1 font-medium"
            style={{ color: colors.text }}
          >
            {item.rating.toFixed(1)} <Text className="opacity-70">• {item.category}</Text>
          </Text>
        </View>

        <View className="flex-row justify-between items-center mt-1.5">
          <Text
            className="font-extrabold text-[15px]"
            style={{ color: colors.accent }}
          >
            Rp {item.price.toLocaleString("id-ID")}
          </Text>
          <Text
            className="text-[11px] font-medium"
            style={{ color: colors.disabledText }}
          >
            Stok {item.stock}
          </Text>
        </View>

        {item.tags?.length ? (
          <View className="flex-row flex-wrap mt-1">
            {item.tags.slice(0, 2).map((tag, i) => (
              <View
                key={i}
                className="rounded-full px-2 py-0.5 mr-1.5 mt-1"
                style={{
                  backgroundColor:
                    colors.text + "10"
                }}
              >
                <Text
                  className="text-[11px]"
                  style={{ color: colors.disabledText }}
                >
                  #{tag}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        <Text
          className="text-[11px] mt-1"
          style={{ color: colors.disabledText }}
        >
          Diperbarui {formatDate(item.meta?.updatedAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
