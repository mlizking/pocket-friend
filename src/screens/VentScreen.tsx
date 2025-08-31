import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, Card, Button, TextInput, useTheme, ActivityIndicator, Chip } from 'react-native-paper';

// Temporary responses until AI integration
const getTemporaryResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    // Check for very negative content
    if (lowerInput.includes('ตาย') || lowerInput.includes('ฆ่าตัวตาย') || lowerInput.includes('อยากตาย')) {
        return `ฉันเข้าใจว่าคุณรู้สึกเจ็บปวดมาก แต่กรุณาอย่าทำร้ายตัวเอง 💔

🆘 **หากคุณมีความคิดทำร้ายตัวเอง โปรดติดต่อ:**
• สายด่วนสุขภาพจิต: 1323
• สายด่วนไกด์ไลน์: 02-713-6793

คุณไม่ได้อยู่คนเดียว มีคนที่พร้อมช่วยเหลือคุณ ❤️`;
    }

    // Encourage positive responses based on keywords
    if (lowerInput.includes('เครียด') || lowerInput.includes('กดดัน')) {
        return `เข้าใจเลยว่าคุณรู้สึกเครียด 😔 ความเครียดเป็นเรื่องปกติของคนเราทุกคน

💪 **เคล็ดลับแก้เครียด:**
• ลมหายใจเข้าลึกๆ 3-5 ครั้ง
• ออกไปเดินนอกบ้าน หรือออกกำลังกาย
• ฟังเพลงที่ชอบ หรือดูหนังที่ทำให้รู้สึกดี
• คุยกับเพื่อนหรือคนที่ไว้ใจได้

จำไว้ว่า วิกฤตนี้จะผ่านไป คุณเก่งกว่าที่คิด! 🌟`;
    }

    if (lowerInput.includes('เหนื่อย') || lowerInput.includes('ล้า')) {
        return `รู้สึกเหนื่อยล้าใช่ไหม? 😴 การได้พักผ่อนไม่ใช่เรื่องเห็นแก่ตัวนะ

🌙 **แนะนำการพักผ่อน:**
• หลับให้เพียงพอ 7-8 ชั่วโมง
• ทำสิ่งที่ทำให้คุณผ่อนคลาย เช่น อ่านหนังสือ, ฟังเพลง
• ทานอาหารที่มีประโยชน์
• ปฏิเสธสิ่งที่ไม่จำเป็น

คุณทำดีมาแล้ว พักบ้างก็ได้นะ 💙`;
    }

    if (lowerInput.includes('โกรธ') || lowerInput.includes('หงุดหงิด')) {
        return `ความโกรธเป็นอารมณ์ธรรมชาติ แต่อย่าให้มันควบคุมคุณนะ 🔥

🧘 **วิธีจัดการความโกรธ:**
• นับ 1-10 หรือ หายใจเข้าออกช้าๆ
• ออกไปใช้กำลัง เช่น วิ่ง ตีหมอน
• เขียนมันลงกระดาษแล้วฉีกทิ้ง
• คิดถึงสาเหตุที่แท้จริงของความโกรธ

ทุกอย่างจะดีขึ้น คุณจัดการได้! 💚`;
    }

    if (lowerInput.includes('เศร้า') || lowerInput.includes('เซ็ง')) {
        return `เศร้าได้นะ ร้องไห้ได้ อารมณ์เราไม่ได้ผิดหรือถูกเสมอไป 💙

🌈 **ความเศร้าจะผ่านไป:**
• ยอมรับอารมณ์ของตัวเอง
• ทำกิจกรรมเล็กๆ ที่ทำให้รู้สึกดี
• ออกแสงแดด ธรรมชาติช่วยเยียวยาใจได้
• คุยกับคนที่เข้าใจ

วันพรุ่งนี้อาจจะสดใสขึ้น ขอแค่คุณอย่าถอดใจ 🌟`;
    }

    // Generic positive response
    return `ขอบคุณที่เล่าให้ฟัง 🤗 ฉันเข้าใจว่าคุณกำลังผ่านช่วงเวลาที่ไม่ง่าย

💝 **จำไว้ว่า:**
• ทุกปัญหาล้วนมีทางออก
• คุณแข็งแกร่งกว่าที่คิด
• การขอความช่วยเหลือไม่ใช่เรื่องอาย
• วันพรุ่งนี้มีโอกาสที่จะดีกว่าวันนี้

ฉันเชื่อในตัวคุณ และพร้อมอยู่เคียงข้างคุณเสมอ ❤️`;
};

export default function VentScreen() {
    const theme = useTheme();
    const [userInput, setUserInput] = useState('');
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [conversationHistory, setConversationHistory] = useState<Array<{ input: string, response: string }>>([]);

    const suggestions = [
        'รู้สึกเครียดมาก',
        'ทำงานเหนื่อยเกิน',
        'โกรธแต่ไม่รู้จะทำไง',
        'เซ็งกับชีวิต',
        'รู้สึกเหงา',
    ];

    const handleSubmit = async () => {
        if (!userInput.trim()) return;

        setIsLoading(true);

        // Simulate AI processing time
        setTimeout(() => {
            const aiResponse = getTemporaryResponse(userInput);
            setResponse(aiResponse);
            setConversationHistory([...conversationHistory, { input: userInput, response: aiResponse }]);
            setIsLoading(false);
        }, 1500);
    };

    const handleSuggestionPress = (suggestion: string) => {
        setUserInput(suggestion);
    };

    const clearAll = () => {
        setUserInput('');
        setResponse('');
        setConversationHistory([]);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView style={[styles.scrollContainer, { backgroundColor: theme.colors.background }]}>
                <View style={styles.header}>
                    <Text variant="headlineSmall" style={[styles.headerText, { color: theme.colors.secondary }]}>
                        💭 บอกเล่าเรื่องราวของคุณ
                    </Text>
                    <Text variant="bodyMedium" style={[styles.subHeader, { color: theme.colors.onSurfaceVariant }]}>
                        ระบายให้หมด เพื่อนจะฟังและให้คำปรึกษา
                    </Text>
                </View>

                {/* Suggestions */}
                {!response && (
                    <View style={styles.suggestionsContainer}>
                        <Text variant="bodySmall" style={[styles.suggestionsTitle, { color: theme.colors.onSurfaceVariant }]}>
                            💡 หัวข้อแนะนำ:
                        </Text>
                        <View style={styles.suggestionsWrapper}>
                            {suggestions.map((suggestion, index) => (
                                <Chip
                                    key={index}
                                    mode="outlined"
                                    onPress={() => handleSuggestionPress(suggestion)}
                                    style={[styles.suggestionChip, { borderColor: theme.colors.secondary }]}
                                    textStyle={{ color: theme.colors.secondary }}
                                >
                                    {suggestion}
                                </Chip>
                            ))}
                        </View>
                    </View>
                )}

                {/* Input Section */}
                <View style={styles.inputContainer}>
                    <Card style={[styles.inputCard, { backgroundColor: theme.colors.surface }]} elevation={2}>
                        <Card.Content>
                            <TextInput
                                label="เล่าให้ฟังหน่อย..."
                                value={userInput}
                                onChangeText={setUserInput}
                                mode="outlined"
                                multiline
                                numberOfLines={4}
                                style={styles.textInput}
                                outlineColor={theme.colors.secondary}
                                activeOutlineColor={theme.colors.secondary}
                                placeholder="บอกเล่าความรู้สึก ปัญหา หรือสิ่งที่อยากระบายให้ฟัง..."
                            />

                            <View style={styles.inputActions}>
                                <Button
                                    mode="contained"
                                    onPress={handleSubmit}
                                    disabled={!userInput.trim() || isLoading}
                                    loading={isLoading}
                                    style={[styles.submitButton, { backgroundColor: theme.colors.secondary }]}
                                    contentStyle={styles.buttonContent}
                                    icon="send"
                                >
                                    ส่งข้อความ
                                </Button>

                                {userInput.length > 0 && (
                                    <Button
                                        mode="text"
                                        onPress={() => setUserInput('')}
                                        textColor={theme.colors.onSurfaceVariant}
                                    >
                                        ล้าง
                                    </Button>
                                )}
                            </View>
                        </Card.Content>
                    </Card>
                </View>

                {/* Loading */}
                {isLoading && (
                    <Card style={[styles.responseCard, { backgroundColor: theme.colors.surface }]} elevation={2}>
                        <Card.Content style={styles.loadingContent}>
                            <ActivityIndicator size="large" color={theme.colors.secondary} />
                            <Text variant="bodyLarge" style={[styles.loadingText, { color: theme.colors.secondary }]}>
                                กำลangคิดคำตอบที่ดีที่สุดให้คุณ...
                            </Text>
                        </Card.Content>
                    </Card>
                )}

                {/* Response Section */}
                {response && !isLoading && (
                    <View style={styles.responseContainer}>
                        <Card style={[styles.responseCard, { backgroundColor: theme.colors.surface }]} elevation={3}>
                            <Card.Content>
                                <View style={styles.responseHeader}>
                                    <Text variant="titleMedium" style={[styles.responseTitle, { color: theme.colors.secondary }]}>
                                        🤗 คำตอบจากเพื่อน
                                    </Text>
                                </View>

                                <Text variant="bodyLarge" style={[styles.responseText, { color: theme.colors.onSurface }]}>
                                    {response}
                                </Text>
                            </Card.Content>
                        </Card>

                        <View style={styles.followUpActions}>
                            <Button
                                mode="outlined"
                                onPress={() => {
                                    setResponse('');
                                    setUserInput('');
                                }}
                                style={[styles.followUpButton, { borderColor: theme.colors.secondary }]}
                                textColor={theme.colors.secondary}
                                icon="chat-plus"
                            >
                                เล่าเรื่องใหม่
                            </Button>

                            <Button
                                mode="text"
                                onPress={clearAll}
                                textColor={theme.colors.onSurfaceVariant}
                                icon="delete-sweep"
                            >
                                ล้างทั้งหมด
                            </Button>
                        </View>
                    </View>
                )}

                {/* Conversation History Preview */}
                {conversationHistory.length > 0 && !isLoading && (
                    <View style={styles.historyContainer}>
                        <Text variant="titleSmall" style={[styles.historyTitle, { color: theme.colors.onSurfaceVariant }]}>
                            📝 บทสนทนาก่อนหน้า ({conversationHistory.length})
                        </Text>

                        {conversationHistory.slice(-2).map((item, index) => (
                            <Card
                                key={index}
                                style={[styles.historyCard, { backgroundColor: theme.colors.surfaceVariant }]}
                                elevation={1}
                            >
                                <Card.Content style={styles.historyContent}>
                                    <Text variant="bodySmall" style={[styles.historyInput, { color: theme.colors.onSurfaceVariant }]}>
                                        คุณ: {item.input.substring(0, 50)}{item.input.length > 50 ? '...' : ''}
                                    </Text>
                                    <Text variant="bodySmall" style={[styles.historyResponse, { color: theme.colors.secondary }]}>
                                        เพื่อน: {item.response.substring(0, 100)}{item.response.length > 100 ? '...' : ''}
                                    </Text>
                                </Card.Content>
                            </Card>
                        ))}
                    </View>
                )}

                <View style={styles.footer}>
                    <Text variant="bodySmall" style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}>
                        🔒 ข้อมูลของคุณปลอดภัย เพื่อนจะไม่เก็บข้อมูลส่วนตัว
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContainer: {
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
    suggestionsContainer: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    suggestionsTitle: {
        marginBottom: 8,
        fontWeight: 'bold',
    },
    suggestionsWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    suggestionChip: {
        marginBottom: 4,
    },
    inputContainer: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    inputCard: {
        borderRadius: 16,
    },
    textInput: {
        marginBottom: 16,
        backgroundColor: 'transparent',
    },
    inputActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    submitButton: {
        borderRadius: 12,
    },
    buttonContent: {
        paddingVertical: 4,
    },
    responseContainer: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    responseCard: {
        borderRadius: 16,
        marginBottom: 16,
    },
    responseHeader: {
        marginBottom: 16,
    },
    responseTitle: {
        fontWeight: 'bold',
    },
    responseText: {
        lineHeight: 24,
        fontSize: 16,
    },
    loadingContent: {
        padding: 32,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    followUpActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    followUpButton: {
        borderRadius: 12,
        borderWidth: 2,
    },
    historyContainer: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    historyTitle: {
        marginBottom: 12,
        fontWeight: 'bold',
    },
    historyCard: {
        borderRadius: 12,
        marginBottom: 8,
    },
    historyContent: {
        padding: 12,
    },
    historyInput: {
        fontStyle: 'italic',
        marginBottom: 4,
    },
    historyResponse: {
        fontSize: 12,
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