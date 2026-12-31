import HeroSplit from "@/components/hero-section-split";

const items = Array.from({length:8}, (_,i) => ({title: `Original dashboard design ${i+1}`, imageUrl: `/demo/hero-section-split/gallery-${i+1}.svg`}));
export default function Example() {
  return <HeroSplit items={items} />;
}
