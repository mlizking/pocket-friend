import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
    const theme = useTheme();
    const navigation = useNavigation<NavigationProp>();

    const menuItems = [
        {
            id: 'encourage',
            title: 'ให้กำลังใจ',
            subtitle: 'รับข้อความให้กำลังใจ\nเพื่อวันที่ดีกว่าเดิม',
            icon: '💪',
            color: theme.colors.primary,
            action: () => navigation.navigate('Encourage')
        },
        {
            id: 'vent',
            title: 'บ่น & ระบาย',
            subtitle: 'บอกเล่าเรื่องราวของคุณ\nรับคำปรึกษาและกำลังใจ',
            icon: '💭',
            color: theme.colors.secondary,
            action: () => navigation.navigate('Vent')
        },
        {
            id: 'article',
            title: 'บทความน่าสนใจ',
            subtitle: 'เรียนรู้สิ่งใหม่ๆ\nในเวลาเพียงไม่กี่นาที',
            icon: '📚',
            color: theme.colors.tertiary,
            action: () => navigation.navigate('Article')
        }
    ];

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text variant="headlineMedium" style={styles.welcomeText}>
                    สวัสดี! 🌟
                </Text>
                <Text variant="bodyLarge" style={[styles.subTitle, { color: theme.colors.onSurfaceVariant }]}>
                    วันนี้อยากทำอะไรดี?
                </Text>
            </View>

            <View style={styles.menuContainer}>
                {menuItems.map((item, index) => (
                    <Card
                        key={item.id}
                        style={[
                            styles.menuCard,
                            {
                                backgroundColor: theme.colors.surface,
                                marginTop: index > 0 ? 16 : 0,
                            }
                        ]}
                        elevation={2}
                    >
                        <Card.Content style={styles.cardContent}>
                            <View style={styles.cardHeader}>
                                <Text style={[styles.iconText, { color: item.color }]}>
                                    {item.icon}
                                </Text>
                                <View style={styles.textContainer}>
                                    <Text variant="titleLarge" style={[styles.cardTitle, { color: item.color }]}>
                                        {item.title}
                                    </Text>
                                    <Text variant="bodyMedium" style={[styles.cardSubtitle, { color: theme.colors.onSurfaceVariant }]}>
                                        {item.subtitle}
                                    </Text>
                                </View>
                            </View>
                            <Button
                                mode="contained"
                                onPress={item.action}
                                style={[styles.actionButton, { backgroundColor: item.color }]}
                                contentStyle={styles.buttonContent}
                            >
                                เริ่มเลย
                            </Button>
                        </Card.Content>
                    </Card>
                ))}
            </View>

            <View style={styles.footer}>
                <Text variant="bodySmall" style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}>
                    เพื่อนจิ๋วที่พร้อมอยู่เคียงข้างคุณเสมอ ❤️
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 24,
        alignItems: 'center',
    },
    welcomeText: {
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subTitle: {
        textAlign: 'center',
        marginBottom: 8,
    },
    menuContainer: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    menuCard: {
        borderRadius: 16,
    },
    cardContent: {
        padding: 20,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    iconText: {
        fontSize: 32,
        marginRight: 16,
        marginTop: 4,
    },
    textContainer: {
        flex: 1,
    },
    cardTitle: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    cardSubtitle: {
        lineHeight: 20,
    },
    actionButton: {
        borderRadius: 12,
        alignSelf: 'flex-end',
    },
    buttonContent: {
        paddingHorizontal: 16,
        paddingVertical: 4,
    },
    footer: {
        padding: 24,
        alignItems: 'center',
    },
    footerText: {
        textAlign: 'center',
        fontStyle: 'italic',
    },
});