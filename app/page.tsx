import LuckySpinWheel from '@/components/LuckySpinWheel';

export const metadata = {
  title: 'Lucky Spin - Quay Thưởng',
  description: 'Ứng dụng quay thưởng may mắn với 42 người tham gia và 10 giải thưởng',
  keywords: 'lucky spin, quay thưởng, minigame, wheel of fortune',
};

export default function Home() {
  return (
    <main>
      <LuckySpinWheel />
    </main>
  );
}