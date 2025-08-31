import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Animated } from 'react-native';
import { Text, Card, Button, useTheme, ActivityIndicator } from 'react-native-paper';

// Database ข้อความให้กำลังใจ
const encouragementMessages = [
    {
        message: "คุณสำคัญมากกว่าที่คิด ทุกวันที่คุณตื่นขึ้นมาคือชัยชนะแล้ว 🌟",
        author: "จากใจเพื่อน"
    },
    {
        message: "ความผิดพลาดไม่ได้หมายความว่าคุณล้มเหลว แต่หมายความว่าคุณกำลังเรียนรู้ 💪",
        author: "คำหวานใจ"
    },
    {
        message: "วันนี้อาจจะหนักหน่วย แต่จำไว้ว่าคุณเก่งกว่าที่คิดเสมอ ✨",
        author: "เพื่อนคู่ใจ"
    },
    {
        message: "ทุกครั้งที่คุณหายใจเข้าออก คือการเลือกที่จะต่อสู้กับชีวิตต่อไป 🌸",
        author: "กำลังใจจากใจ"
    },
    {
        message: "คุณไม่จำเป็นต้องสมบูรณ์แบบ แค่เป็นตัวของตัวเองก็เยี่ยมแล้ว 🦋",
        author: "รักจากเพื่อน"
    },
    {
        message: "ความเศร้าในวันนี้จะผ่านไป แต่ความแข็งแกร่งของคุณจะอยู่ตลodกาล 🌈",
        author: "เพื่อนแท้"
    },
    {
        message: "แม้ทางจะมืดมิด แต่คุณคือแสงสว่างของตัวเอง 🔦",
        author: "แสงแห่งหวัง"
    },
    {
        message: "การดูแลตัวเองไม่ใช่เรื่องเห็นแก่ตัว แต่เป็นเรื่องจำเป็น 🌺",
        author: "เพื่อนใจดี"
    },
    {
        message: "วันนี้คุณแค่ต้องอยู่รอด พรุ่งนี้เราจะลองอีกครั้ง 🌅",
        author: "ไหล่เพื่อน"
    },
    {
        message: "ความฝันของคุณรอคุณอยู่ แม้จะต้องใช้เวลา แต่คุณไปถึงได้ 🎯",
        author: "เชียร์ใจ"
    }
];

export default function EncourageScreen() {
    const theme = useTheme();
    const [currentMessage, setCurrentMessage] = useState<typeof encouragementMessages[0] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [fadeAnim] = useState(new Animated.Value(0));

    const getRandomMessage = () => {
        setIsLoading(true);

        // Simulate loading for better UX
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * encouragementMessages.length);
            setCurrentMessage(encouragementMessages[randomIndex]);
            setIsLoading(false);

            // Fade in animation
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }).start();
        }, 1000);
    };

    const handleNewMessage = () => {
        // Fade out first
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
        }).start(() => {
            getRandomMessage();
        });
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text variant="headlineSmall" style={[styles.headerText, { color: theme.colors.primary }]}>
                    💝 ข้อความพิเศษสำหรับคุณ
                </Text>
                <Text variant="bodyMedium" style={[styles.subHeader, { color: theme.colors.onSurfaceVariant }]}>
                    กดปุ่มเพื่อรับกำลังใจจากเพื่อน
                </Text>
            </View>

            <View style={styles.messageContainer}>
                {!currentMessage && !isLoading && (
                    <Card style={[styles.welcomeCard, { backgroundColor: theme.colors.surface }]} elevation={1}>
                        <Card.Content style={styles.welcomeContent}>
                            <Text variant="titleMedium" style={[styles.welcomeTitle, { color: theme.colors.primary }]}>
                                🤗 ยินดีต้อนรับ!
                            </Text>
                            <Text variant="bodyMedium" style={[styles.welcomeText, { color: theme.colors.onSurfaceVariant }]}>
                                เมื่อไหร่ที่คุณรู้สึกท้อแท้ เหนื่อยล้า หรือต้องการกำลังใจ{'\n'}
                                แค่กดปุ่มด้านล่าง เพื่อนจะส่งข้อความให้กำลังใจถึงคุณ ❤️
                            </Text>
                        </Card.Content>
                    </Card>
                )}

                {isLoading && (
                    <Card style={[styles.messageCard, { backgroundColor: theme.colors.surface }]} elevation={2}>
                        <Card.Content style={styles.loadingContent}>
                            <ActivityIndicator size="large" color={theme.colors.primary} />
                            <Text variant="bodyLarge" style={[styles.loadingText, { color: theme.colors.primary }]}>
                                กำลังเตรียมข้อความพิเศษ...
                            </Text>
                        </Card.Content>
                    </Card>
                )}

                {currentMessage && !isLoading && (
                    <Animated.View style={{ opacity: fadeAnim }}>
                        <Card style={[styles.messageCard, { backgroundColor: theme.colors.surface }]} elevation={3}>
                            <Card.Content style={styles.messageContent}>
                                <Text variant="bodyLarge" style={[styles.messageText, { color: theme.colors.onSurface }]}>
                                    "{currentMessage.message}"
                                </Text>
                                <Text variant="bodySmall" style={[styles.authorText, { color: theme.colors.primary }]}>
                                    — {currentMessage.author}
                                </Text>
                            </Card.Content>
                        </Card>
                    </Animated.View>
                )}
            </View>

            <View style={styles.actionContainer}>
                <Button
                    mode="contained"
                    onPress={currentMessage ? handleNewMessage : getRandomMessage}
                    loading={isLoading}
                    disabled={isLoading}
                    style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
                    contentStyle={styles.buttonContent}
                    icon="heart"
                >
                    {currentMessage ? 'ข้อความใหม่' : 'ให้กำลังใจหน่อย'}
                </Button>

                {currentMessage && (
                    <Button
                        mode="outlined"
                        onPress={handleNewMessage}
                        style={[styles.secondaryButton, { borderColor: theme.colors.primary }]}
                        contentStyle={styles.buttonContent}
                        textColor={theme.colors.primary}
                        icon="refresh"
                    >
                        อีกข้อความ
                    </Button>
                )}
            </View>

            <View style={styles.footer}>
                <Text variant="bodySmall" style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}>
                    💡 เคล็ดลับ: บันทึกข้อความที่ชอบไว้อ่านเวลาเศร้า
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
    headerText: {
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    subHeader: {
        textAlign: 'center',
        lineHeight: 20,
    },
    messageContainer: {
        paddingHorizontal: 16,
        minHeight: 200,
    },
    welcomeCard: {
        borderRadius: 16,
    },
    welcomeContent: {
        padding: 24,
        alignItems: 'center',
    },
    welcomeTitle: {
        fontWeight: 'bold',
        marginBottom: 16,
    },
    welcomeText: {
        textAlign: 'center',
        lineHeight: 22,
    },
    messageCard: {
        borderRadius: 16,
    },
    messageContent: {
        padding: 24,
    },
    messageText: {
        fontSize: 18,
        lineHeight: 26,
        textAlign: 'center',
        marginBottom: 16,
        fontStyle: 'italic',
    },
    authorText: {
        textAlign: 'right',
        fontWeight: 'bold',
    },
    loadingContent: {
        padding: 40,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 16,
        fontWeight: 'bold',
    },
    actionContainer: {
        paddingHorizontal: 24,
        paddingVertical: 32,
        gap: 12,
    },
    actionButton: {
        borderRadius: 12,
    },
    secondaryButton: {
        borderRadius: 12,
        borderWidth: 2,
    },
    buttonContent: {
        paddingVertical: 8,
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