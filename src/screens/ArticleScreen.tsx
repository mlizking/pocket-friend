import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Animated } from 'react-native';
import { Text, Card, Button, useTheme, ActivityIndicator, Chip } from 'react-native-paper';

interface Article {
    id: string;
    title: string;
    category: string;
    readTime: string;
    content: string;
    tags: string[];
    emoji: string;
}

// Database บทความน่าสนใจ
const articles: Article[] = [
    {
        id: '1',
        title: 'ทำไมการนอนหลับถึงสำคัญกับสุขภาพจิต',
        category: 'สุขภาพ',
        readTime: '3 นาที',
        emoji: '😴',
        tags: ['นอนหลับ', 'สุขภาพจิต', 'ชีวิตประจำวัน'],
        content: `🌙 **การนอนหลับไม่ใช่แค่การพักผ่อน แต่เป็นการซ่อมแซมจิตใจ**

**ทำไมการนอนหลับถึงมีผลกับใจ?**
• สมองใช้เวลานอนในการจัดระเบียบความทรงจำ
• ระดับฮอร์โมน serotonin และ dopamine กลับสู่สมดุล
• ระบบภูมิคุ้มกันได้รับการซ่อมแซม

**เคล็ดลับนอนหลับดี:**
• ตื่นนอนเวลาเดียวกันทุกวัน
• หลีกเลี่ยงหน้าจอ 1 ชั่วโมงก่อนนอน
• ปรับอุณหภูมิห้องให้เย็น (20-22°C)
• ทำกิจกรรมผ่อนคลายก่อนนอน

**สัญญาณที่ต้องปรับปรุง:**
• หลับยาก ตื่นบ่อย
• ตื่นมาไม่สดชื่น
• หงุดหงิดง่าย วิตกกังวล

จำไว้: การนอนหลับเพียงพอคือการลงทุนกับตัวเอง ไม่ใช่การขี้เกียจ! 💤✨`
    },
    {
        id: '2',
        title: 'ศิลปะแห่งการฟัง: เทคนิคที่เปลี่ยนชีวิต',
        category: 'ความสัมพันธ์',
        readTime: '4 นาที',
        emoji: '👂',
        tags: ['การฟัง', 'ความสัมพันธ์', 'ทักษะชีวิต'],
        content: `👂 **การฟังที่แท้จริงคือการให้ของขวัญที่ล้ำค่าที่สุด**

**ความแตกต่างระหว่าง "ได้ยิน" กับ "ฟัง":**
• ได้ยิน = รับเสียง, ฟัง = รับใจ
• ได้ยิน = รอคิวพูด, ฟัง = เข้าใจจริง
• ได้ยิน = ใช้หู, ฟัง = ใช้ทั้งใจ

**5 ขั้นตอนการฟังอย่างมีประสิทธิภาพ:**
1. **หยุดทำสิ่งอื่น** - ให้ความสนใจเต็มที่
2. **ดูสายตา** - แสดงความใส่ใจ
3. **อย่าขัด** - ให้พูดจนจบ
4. **สะท้อนความรู้สึก** - "เห็นด้วยว่าคุณผิดหวัง"
5. **ถามเพิ่ม** - แสดงความสนใจลึกซึ้ง

**ประโยชน์ของการฟังดี:**
• ลดความขัดแย้ง 70%
• เพิ่มความไว้วางใจ
• ทำให้คนรู้สึกมีค่า
• เรียนรู้มุมมองใหม่ๆ

**อุปสรรคที่ต้องระวัง:**
• มือถือ และสิ่งรบกวน
• คิดว่าตัวเองรู้ดีกว่า
• รีบอยากให้คำแนะนำ

การฟังคือศิลปะที่ฝึกได้ เริ่มวันนี้กับคนที่คุณรัก! 💝`
    },
    {
        id: '3',
        title: '5 นาทีแห่งการทำสมาธิ เปลี่ยนวันคุณได้',
        category: 'จิตใจ',
        readTime: '3 นาที',
        emoji: '🧘',
        tags: ['สมาธิ', 'ความเครียด', 'การผ่อนคลาย'],
        content: `🧘‍♀️ **ทำสมาธิไม่ใช่เรื่องยาก แค่ 5 นาทีก็เปลี่ยนชีวิตได้**

**ทำไมต้องทำสมาธิ?**
• ลดความเครียดได้ถึง 40%
• เพิ่มสมาธิและจดจ่อ
• ปรับปรุงการนอนหลับ
• เสริมสร้างความมั่นใจ

**เทคนิค "4-7-8" สำหรับมือใหม่:**
1. หายใจเข้าจมูก 4 จังหวะ
2. กลั้นหายใจ 7 จังหวะ  
3. หายใจออกปาก 8 จังหวะ
4. ทำซ้ำ 4 รอบ

**สมาธิแบบ Body Scan (5 นาที):**
• นอนหรือนั่งสบายๆ
• เริ่มจากหัวแม่เท้า ค่อยๆ ไปยังศีรษะ
• สังเกตความรู้สึกในแต่ละส่วน
• ไม่ต้องเปลี่ยนอะไร แค่สังเกต

**ข้ออ้างที่มักพบ (และวิธีแก้):**
• "ไม่มีเวลา" → เริ่ม 1-2 นาที
• "คิดอะไรไม่หยุด" → ปกติดี ค่อยๆ ฝึก
• "นั่งไม่นิ่ง" → ลองเดินสมาธิ

**แอพแนะนำ:**
• Headspace (มีภาษาไทย)
• Calm (เสียงธรรมชาติ)
• Insight Timer (ฟรี)

เริ่มวันนี้: ตั้งนาฬิกา 5 นาที หลับตาลึก แล้วหายใจ 🌿✨`
    },
    {
        id: '4',
        title: 'อาหารบำรุงสมอง: กินอย่างไรให้ฉลาดขึ้น',
        category: 'สุขภาพ',
        readTime: '4 นาที',
        emoji: '🧠',
        tags: ['อาหาร', 'สมอง', 'ความจำ'],
        content: `🧠 **สมองใช้พลังงาน 20% ของร่างกาย เลี้ยงให้ดีจะทำงานดีขึ้น**

**อาหารซุปเปอร์ฟู้ดสำหรับสมอง:**

🫐 **บลูเบอรี่ - ยาปรับปรุงความจำ**
• อุดมด้วย Anthocyanins ปกป้องเซลล์สมอง
• ช่วยเพิ่มการเชื่อมต่อระหว่างเซลล์ประสาท
• ทาน 1/2 ถ้วยต่อวัน

🥑 **อะโวคาโด - น้ำมันดีสำหรับสมอง**
• โอเมก้า-3 บำรุงเยื่อหุ้มสมอง
• ปรับปรุงการไหลเวียนเลือดไปสมอง
• เพิ่มสมาธิและจดจ่อ

🌰 **ถั่วและเมล็ด - โปรตีนบำรุงสมอง**
• วิตามิน E ป้องกันความเสื่อม
• แมกนีเซียมช่วยผ่อนคลาย
• เล่นเก้าอี้กินสู่ 1 กำมือต่อวัน

**เวลาที่เหมาะสำหรับสมอง:**
• **เช้า**: โปรตีน + คาร์โบไฮเดรตซับซ้อน
• **กลางวัน**: ผัก + ปลา + ธัญพืช
• **เย็น**: ผักใบเขียว + ของหวานธรรมชาติ

**ของควรหลีกเลี่ยง:**
• น้ำตาลขาว (ทำให้ง่วง)
• อาหารทอด (อักเสบสมอง)
• แอลกอฮอล์เกินขนาด
• คาเฟอีนหลัง 14:00

**เคล็ดลับเพิ่ม:**
• ดื่มน้ำ 8-10 แก้ว/วัน
• ออกกำลังกาย 30 นาที/วัน
• นอนหลับ 7-8 ชั่วโมง

จำไว้: อาหารที่ดีต่อหัวใจ ดีต่อสมองด้วย! 🧠💪`
    },
    {
        id: '5',
        title: 'การเรียนรู้ภาษาใหม่: ปลดล็อกพลังสมอง',
        category: 'การเรียนรู้',
        readTime: '5 นาที',
        emoji: '🗣️',
        tags: ['ภาษา', 'สมอง', 'ทักษะ'],
        content: `🗣️ **เรียนภาษาใหม่ = ออกกำลังกายให้กับสมอง**

**ประโยชน์ที่คาดไม่ถึง:**
• เพิ่ม IQ เฉลี่ย 5-10 คะแนน
• ชะลอความเสื่อมของสมอง 4-5 ปี
• ปรับปรุงทักษะการแก้ปัญหา
• เพิ่มความมั่นใจและความคิดสร้างสรรค์

**วิทยาศาสตร์เบื้องหลัง:**
• สมองสร้างเส้นประสาทใหม่
• เพิ่มปริมาตร Gray Matter
• ฝึกการทำงานพร้อมกัน (Multitasking)
• เสริม Working Memory

**แผนการเรียน 20 นาที/วัน:**

**สัปดาห์ที่ 1-2: พื้นฐาน**
• คำทักทาย และตัวเลข
• ศัพท์ประจำวัน 50-100 คำ

**สัปดาห์ที่ 3-4: สื่อสาร**
• ประโยคพื้นฐาน
• การสนทนาแนะนำตัว

**เดือนที่ 2-3: ขยายขอบเขต**
• ดูซีรีส์ใส่ซับ
• ฟังเพลงและอ่านเนื้อเพลง
• แชทกับเจ้าของภาษา

**เครื่องมือแนะนำ:**
• Duolingo (เกมสนุก)
• HelloTalk (คุยกับชาวต่างชาติ)
• Netflix (ปรับซับได้)
• YouTube (เนื้อหาฟรีเยอะ)

**เคล็ดลับความสำเร็จ:**
• ตั้งเป้าเล็กๆ ทำได้ทุกวัน
• อย่าไขว่เขวเรื่องไวยากรณ์ตอนแรก
• ผิดได้ แค่เรียนรู้
• หาเพื่อนเรียนด้วยกัน

**ภาษาแนะนำสำหรับมือใหม่:**
• อังกฤษ (ใช้ได้ทั่วโลก)
• เกาหลี (ทรենด์และวัฒนธรรม)
• ญี่ปุ่น (เทคโนโลยีและอนิเมะ)
• จีน (โอกาสธุรกิจ)

เริ่มต้นวันนี้: เลือก 1 ภาษา เรียน 5 นาทีแรก! 🚀`
    }
];

export default function ArticleScreen() {
    const theme = useTheme();
    const [currentArticle, setCurrentArticle] = useState<Article | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [fadeAnim] = useState(new Animated.Value(0));

    const categories = ['ทั้งหมด', 'สุขภาพ', 'จิตใจ', 'ความสัมพันธ์', 'การเรียนรู้'];
    const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');

    const getRandomArticle = () => {
        setIsLoading(true);

        setTimeout(() => {
            const filteredArticles = selectedCategory === 'ทั้งหมด'
                ? articles
                : articles.filter(article => article.category === selectedCategory);

            const randomIndex = Math.floor(Math.random() * filteredArticles.length);
            setCurrentArticle(filteredArticles[randomIndex]);
            setIsLoading(false);

            // Fade in animation
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }).start();
        }, 1200);
    };

    const handleNewArticle = () => {
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
        }).start(() => {
            getRandomArticle();
        });
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text variant="headlineSmall" style={[styles.headerText, { color: theme.colors.tertiary }]}>
                    📚 บทความน่าสนใจ
                </Text>
                <Text variant="bodyMedium" style={[styles.subHeader, { color: theme.colors.onSurfaceVariant }]}>
                    เรียนรู้สิ่งใหม่ในเวลาเพียงไม่กี่นาที
                </Text>
            </View>

            {/* Category Filter */}
            <View style={styles.categoryContainer}>
                <Text variant="bodySmall" style={[styles.categoryTitle, { color: theme.colors.onSurfaceVariant }]}>
                    🏷️ หมวดหมู่:
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                    {categories.map((category) => (
                        <Chip
                            key={category}
                            mode={selectedCategory === category ? 'flat' : 'outlined'}
                            onPress={() => setSelectedCategory(category)}
                            style={[
                                styles.categoryChip,
                                {
                                    backgroundColor: selectedCategory === category ? theme.colors.tertiary : 'transparent',
                                    borderColor: theme.colors.tertiary,
                                }
                            ]}
                            textStyle={{
                                color: selectedCategory === category ? 'white' : theme.colors.tertiary
                            }}
                        >
                            {category}
                        </Chip>
                    ))}
                </ScrollView>
            </View>

            <View style={styles.contentContainer}>
                {!currentArticle && !isLoading && (
                    <Card style={[styles.welcomeCard, { backgroundColor: theme.colors.surface }]} elevation={1}>
                        <Card.Content style={styles.welcomeContent}>
                            <Text variant="titleMedium" style={[styles.welcomeTitle, { color: theme.colors.tertiary }]}>
                                🎯 พร้อมเรียนรู้แล้ว?
                            </Text>
                            <Text variant="bodyMedium" style={[styles.welcomeText, { color: theme.colors.onSurfaceVariant }]}>
                                คลิกปุ่มด้านล่างเพื่อรับบทความสุ่มที่น่าสนใจ{'\n'}
                                แต่ละบทความอ่านจบได้ภายใน 3-5 นาที 📖
                            </Text>
                        </Card.Content>
                    </Card>
                )}

                {isLoading && (
                    <Card style={[styles.articleCard, { backgroundColor: theme.colors.surface }]} elevation={2}>
                        <Card.Content style={styles.loadingContent}>
                            <ActivityIndicator size="large" color={theme.colors.tertiary} />
                            <Text variant="bodyLarge" style={[styles.loadingText, { color: theme.colors.tertiary }]}>
                                กำลังเลือกบทความดีๆ ให้คุณ...
                            </Text>
                        </Card.Content>
                    </Card>
                )}

                {currentArticle && !isLoading && (
                    <Animated.View style={{ opacity: fadeAnim }}>
                        <Card style={[styles.articleCard, { backgroundColor: theme.colors.surface }]} elevation={3}>
                            <Card.Content style={styles.articleContent}>
                                {/* Article Header */}
                                <View style={styles.articleHeader}>
                                    <Text style={styles.articleEmoji}>{currentArticle.emoji}</Text>
                                    <View style={styles.articleMeta}>
                                        <Text variant="titleLarge" style={[styles.articleTitle, { color: theme.colors.onSurface }]}>
                                            {currentArticle.title}
                                        </Text>
                                        <View style={styles.metaInfo}>
                                            <Chip
                                                mode="flat"
                                                compact
                                                style={[styles.categoryBadge, { backgroundColor: theme.colors.tertiary }]}
                                                textStyle={{ color: 'white', fontSize: 12 }}
                                            >
                                                {currentArticle.category}
                                            </Chip>
                                            <Text variant="bodySmall" style={[styles.readTime, { color: theme.colors.onSurfaceVariant }]}>
                                                ⏱️ {currentArticle.readTime}
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                {/* Article Content */}
                                <ScrollView style={styles.articleBody} nestedScrollEnabled>
                                    <Text variant="bodyLarge" style={[styles.articleText, { color: theme.colors.onSurface }]}>
                                        {currentArticle.content}
                                    </Text>
                                </ScrollView>

                                {/* Tags */}
                                <View style={styles.tagsContainer}>
                                    <Text variant="bodySmall" style={[styles.tagsTitle, { color: theme.colors.onSurfaceVariant }]}>
                                        🏷️ แท็ก:
                                    </Text>
                                    <View style={styles.tagsWrapper}>
                                        {currentArticle.tags.map((tag, index) => (
                                            <Chip
                                                key={index}
                                                mode="outlined"
                                                compact
                                                style={[styles.tagChip, { borderColor: theme.colors.tertiary }]}
                                                textStyle={{ color: theme.colors.tertiary, fontSize: 12 }}
                                            >
                                                {tag}
                                            </Chip>
                                        ))}
                                    </View>
                                </View>
                            </Card.Content>
                        </Card>
                    </Animated.View>
                )}
            </View>

            <View style={styles.actionContainer}>
                <Button
                    mode="contained"
                    onPress={currentArticle ? handleNewArticle : getRandomArticle}
                    loading={isLoading}
                    disabled={isLoading}
                    style={[styles.actionButton, { backgroundColor: theme.colors.tertiary }]}
                    contentStyle={styles.buttonContent}
                    icon="book-open-variant"
                >
                    {currentArticle ? 'บทความใหม่' : 'อ่านบทความ'}
                </Button>

                {currentArticle && (
                    <Button
                        mode="outlined"
                        onPress={handleNewArticle}
                        style={[styles.secondaryButton, { borderColor: theme.colors.tertiary }]}
                        contentStyle={styles.buttonContent}
                        textColor={theme.colors.tertiary}
                        icon="shuffle-variant"
                    >
                        สุ่มใหม่
                    </Button>
                )}
            </View>

            <View style={styles.footer}>
                <Text variant="bodySmall" style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}>
                    💡 อ่านสม่ำเสมอ 15 นาที/วัน = พัฒนาตัวเอง 365 วัน/ปี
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
    categoryContainer: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    categoryTitle: {
        marginBottom: 8,
        fontWeight: 'bold',
    },
    categoryScroll: {
        flexDirection: 'row',
    },
    categoryChip: {
        marginRight: 8,
        marginBottom: 4,
    },
    contentContainer: {
        paddingHorizontal: 16,
        minHeight: 300,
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
    articleCard: {
        borderRadius: 16,
    },
    articleContent: {
        padding: 20,
    },
    articleHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    articleEmoji: {
        fontSize: 36,
        marginRight: 16,
        marginTop: 4,
    },
    articleMeta: {
        flex: 1,
    },
    articleTitle: {
        fontWeight: 'bold',
        lineHeight: 28,
        marginBottom: 12,
    },
    metaInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    categoryBadge: {
        alignSelf: 'flex-start',
    },
    readTime: {
        fontWeight: 'bold',
    },
    articleBody: {
        maxHeight: 400,
        marginBottom: 20,
    },
    articleText: {
        lineHeight: 24,
        fontSize: 16,
    },
    tagsContainer: {
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        paddingTop: 16,
        marginTop: 16,
    },
    tagsTitle: {
        marginBottom: 8,
        fontWeight: 'bold',
    },
    tagsWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    tagChip: {
        marginBottom: 4,
    },
    loadingContent: {
        padding: 40,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 16,
        fontWeight: 'bold',
        textAlign: 'center',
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