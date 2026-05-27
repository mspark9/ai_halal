"use client";

import Link from "next/link";
import {
  ActionIcon,
  Anchor,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Flex,
  Grid,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import {
  IconArrowRight,
  IconBuildingBank,
  IconChartLine,
  IconLeaf,
  IconMoon,
  IconReceipt2,
  IconScan,
  IconShieldCheck,
  IconSun,
} from "@tabler/icons-react";

import classes from "./page.module.css";

const features = [
  {
    icon: IconScan,
    title: "멀티모달 성분 진단",
    description:
      "라벨 사진 한 장으로 비할랄 성분을 자동 검출하고, 한국산 농가 대체재까지 즉시 제안합니다.",
    badge: "P0",
  },
  {
    icon: IconReceipt2,
    title: "4대 인증기관 견적 비교",
    description:
      "KMF · KHA · KOHAS · IHCC 비용·기간을 동시 예측. 회귀 모델 기반 신뢰구간 제공.",
    badge: "P0",
  },
  {
    icon: IconBuildingBank,
    title: "정부 지원사업 매칭",
    description:
      "aT 수출바우처 · 중기부 해외규격인증 지원율(50~90%)을 적용한 실부담 비용을 30초 안에.",
    badge: "P1",
  },
  {
    icon: IconLeaf,
    title: "농가 ↔ 식품기업 매칭",
    description:
      "팜맵 기반 인근 동일 작목 농가 자동 군집. 영농조합 공동인증으로 농가당 부담 85% 절감.",
    badge: "P2",
  },
  {
    icon: IconChartLine,
    title: "KATI 기반 ROI 예측",
    description:
      "Prophet 시계열로 예상 매출 · 손익분기 · 진출국 ROI를 카드 한 장에. 신뢰구간 함께 표시.",
    badge: "P3",
  },
];

const trustItems = [
  "농식품 공공데이터포털",
  "농사로 (RDA)",
  "aT KATI",
  "농식품 팜맵",
  "농식품 빅데이터거래소",
  "식약처 식품안전나라",
  "관세청 TRASS",
];

function ColorSchemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  const computed = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });
  const isLight = computed === "light";
  return (
    <ActionIcon
      onClick={() => setColorScheme(isLight ? "dark" : "light")}
      variant="default"
      size="lg"
      aria-label={isLight ? "다크 모드로 전환" : "라이트 모드로 전환"}
    >
      {isLight ? <IconMoon size={18} /> : <IconSun size={18} />}
    </ActionIcon>
  );
}

export default function Home() {
  return (
    <Box>
      {/* Header */}
      <Box component="header" py="md" className={classes.header}>
        <Container size="xl">
          <Flex justify="space-between" align="center">
            <Group gap="xs">
              <ThemeIcon variant="filled" size={32} radius="md">
                <IconLeaf size={20} />
              </ThemeIcon>
              <Text fw={700} size="lg">
                FarmHalal AI
              </Text>
            </Group>
            <Group gap="sm">
              <Group gap="sm" visibleFrom="sm">
                <Anchor component={Link} href="#features" c="dimmed" size="sm">
                  기능
                </Anchor>
                <Anchor component={Link} href="#data" c="dimmed" size="sm">
                  공공데이터
                </Anchor>
              </Group>
              <ColorSchemeToggle />
              <Button
                component={Link}
                href="/analyze"
                size="sm"
                rightSection={<IconArrowRight size={16} />}
                visibleFrom="sm"
              >
                지금 분석하기
              </Button>
            </Group>
          </Flex>
        </Container>
      </Box>

      {/* Hero */}
      <Box py={{ base: 80, md: 140 }} className={classes.hero}>
        <Container size="lg">
          <Stack align="center" gap="xl">
            <Badge size="lg" variant="light" radius="sm">
              2026.10 인도네시아 BPJPH 할랄 의무화 대응
            </Badge>
            <Title order={1} ta="center" maw={780}>
              라벨 한 장이면
              <br />
              <Text
                inherit
                component="span"
                variant="gradient"
                gradient={{ from: "halalGreen.7", to: "halalGreen.5", deg: 90 }}
              >
                할랄 진출이 끝납니다.
              </Text>
            </Title>
            <Text size="xl" c="dimmed" ta="center" maw={620}>
              비할랄 성분 진단 · 4대 인증기관 견적 비교 · 정부 지원 실부담 산출 · ROI 예측까지
              <br />
              <Text inherit component="span" fw={600}>
                30초 안에.
              </Text>
            </Text>
            <Group gap="md" mt="md">
              <Button
                component={Link}
                href="/analyze"
                size="lg"
                rightSection={<IconArrowRight size={18} />}
              >
                지금 분석하기
              </Button>
              <Button
                component={Link}
                href="#features"
                size="lg"
                variant="default"
              >
                기능 살펴보기
              </Button>
            </Group>
            <Group gap="lg" mt="lg" c="dimmed">
              <Group gap={6}>
                <IconShieldCheck
                  size={18}
                  color="var(--mantine-color-halalGreen-6)"
                />
                <Text size="sm">공공데이터 6종 융합</Text>
              </Group>
              <Group gap={6}>
                <IconShieldCheck
                  size={18}
                  color="var(--mantine-color-halalGreen-6)"
                />
                <Text size="sm">한국 4대 인증기관 동시 비교</Text>
              </Group>
              <Group gap={6} visibleFrom="sm">
                <IconShieldCheck
                  size={18}
                  color="var(--mantine-color-halalGreen-6)"
                />
                <Text size="sm">팜맵 농가 공동인증 매칭</Text>
              </Group>
            </Group>
          </Stack>
        </Container>
      </Box>

      {/* Features */}
      <Box id="features" py={{ base: 80, md: 120 }}>
        <Container size="xl">
          <Stack gap={64}>
            <Stack align="center" gap="sm">
              <Badge variant="outline" size="md" radius="sm">
                CORE FEATURES
              </Badge>
              <Title order={2} ta="center" maw={620}>
                의사결정의 5단계, 한 화면에서
              </Title>
              <Text c="dimmed" ta="center" maw={560}>
                컨설팅사 견적 1,000~3,000만원 · 1~2주의 의사결정 지연을
                무료 · 30초로 단축합니다.
              </Text>
            </Stack>

            <Grid gutter={{ base: "md", md: "xl" }}>
              {features.map((f) => (
                <Grid.Col key={f.title} span={{ base: 12, sm: 6, lg: 4 }}>
                  <Paper p="xl" className={classes.featureCard}>
                    <Stack gap="md">
                      <Group justify="space-between">
                        <ThemeIcon size={48} radius="md" variant="light">
                          <f.icon size={24} />
                        </ThemeIcon>
                        <Badge variant="light" color="gray" radius="sm">
                          {f.badge}
                        </Badge>
                      </Group>
                      <Title order={3} fz="lg">
                        {f.title}
                      </Title>
                      <Text c="dimmed" size="sm" lh={1.6}>
                        {f.description}
                      </Text>
                    </Stack>
                  </Paper>
                </Grid.Col>
              ))}
            </Grid>
          </Stack>
        </Container>
      </Box>

      {/* Trust / Data sources */}
      <Box id="data" py={{ base: 60, md: 100 }} className={classes.dataSection}>
        <Container size="lg">
          <Stack align="center" gap="lg">
            <Badge variant="outline" size="md" radius="sm">
              PUBLIC DATA
            </Badge>
            <Title order={2} ta="center" maw={620}>
              농식품 공공데이터로 만든 의사결정 인프라
            </Title>
            <Text c="dimmed" ta="center" maw={560}>
              핵심 데이터의 70%가 농림축산식품 공공데이터.
              매월·분기 자동 갱신으로 정확도가 스스로 자라납니다.
            </Text>
            <Group justify="center" gap="sm" mt="md">
              {trustItems.map((item) => (
                <Badge
                  key={item}
                  variant="light"
                  color="gray"
                  size="lg"
                  radius="sm"
                >
                  {item}
                </Badge>
              ))}
            </Group>
          </Stack>
        </Container>
      </Box>

      {/* CTA */}
      <Box py={{ base: 80, md: 120 }}>
        <Container size="md">
          <Stack
            align="center"
            gap="lg"
            p={{ base: 40, md: 64 }}
            className={classes.cta}
          >
            <Title order={2} ta="center" c="white" maw={520}>
              지금 라벨을 한 장 올려보세요.
            </Title>
            <Text ta="center" c="halalGreen.1" maw={480}>
              30초 후, 4대 인증기관 견적 · 정부 보조 후 실부담 · 진출국 ROI가 한 화면에 정리됩니다.
            </Text>
            <Button
              component={Link}
              href="/analyze"
              size="lg"
              variant="white"
              color="dark"
              rightSection={<IconArrowRight size={18} />}
            >
              무료로 분석 시작하기
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Footer */}
      <Divider />
      <Box component="footer" py="xl">
        <Container size="xl">
          <Flex justify="space-between" align="center" wrap="wrap" gap="md">
            <Group gap="xs">
              <ThemeIcon variant="light" size={28} radius="md">
                <IconLeaf size={16} />
              </ThemeIcon>
              <Text size="sm" c="dimmed">
                © 2026 FarmHalal AI · AIroum
              </Text>
            </Group>
            <Group gap="lg">
              <Anchor component={Link} href="#features" c="dimmed" size="sm">
                기능
              </Anchor>
              <Anchor component={Link} href="#data" c="dimmed" size="sm">
                공공데이터
              </Anchor>
              <Anchor component={Link} href="/analyze" c="dimmed" size="sm">
                분석 시작
              </Anchor>
            </Group>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
}
